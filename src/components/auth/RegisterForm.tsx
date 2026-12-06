"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AuthSheet, Field, FormNotice, PasswordField, SubmitButton } from "@/components/auth/AuthFields";
import { register } from "@/lib/api/auth";
import { isApiError } from "@/lib/api/errors";
import type { RegisterInput } from "@/lib/api/types";
import { describeError } from "@/lib/auth/session";
import { LIMITS, normalizePhone, validateRegister, type FieldErrors, type RegisterField } from "@/lib/auth/validation";
import { cn } from "@/lib/utils/cn";

/*
 * Registo contra POST /auth/register (RegisterCreate, JSON): first_name,
 * last_name, email, phone_number (9 dígitos, sem +244) e password. Valida no
 * cliente com os mesmos limites do backend.
 *
 * Com a conta criada (201), o formulário é limpo, aparece a mensagem de
 * sucesso a pedir para entrar, e o ecrã segue para o login ao fim de
 * REDIRECT_SECONDS segundos (ou logo, pelo link da mensagem). O registo não
 * inicia sessão: quem se regista entra depois com o email e a palavra-passe.
 */

/** Tempo para ler a mensagem de sucesso antes de abrir o login. */
const REDIRECT_SECONDS = 5;
const LOGIN_AFTER_REGISTER = "/login?registered=1";

export function RegisterForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors<RegisterField>>({});
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [created, setCreated] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  // O Next esconde a página em vez de a desmontar (React Activity): ao sair,
  // o formulário fica vazio para a próxima visita.
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => {
      form?.reset();
      setPassword("");
      setErrors({});
      setFormError(null);
      setPending(false);
      setCreated(false);
    };
  }, []);

  // Depois do sucesso: leva o foco para a mensagem e abre o login.
  useEffect(() => {
    if (!created) return;
    successRef.current?.focus();
    const timer = window.setTimeout(() => router.replace(LOGIN_AFTER_REGISTER), REDIRECT_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [created, router]);

  function focusField(field: string) {
    formRef.current?.querySelector<HTMLInputElement>(`#campo-${field}`)?.focus();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending || created) return;
    const data = new FormData(e.currentTarget);
    const values: Record<RegisterField, string> = {
      first_name: String(data.get("first_name") ?? ""),
      last_name: String(data.get("last_name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone_number: String(data.get("phone_number") ?? ""),
      password: String(data.get("password") ?? ""),
      password_confirm: String(data.get("password_confirm") ?? ""),
    };
    const found = validateRegister(values);
    setErrors(found);
    setFormError(null);

    const first = Object.keys(found)[0];
    if (first) {
      focusField(first);
      return;
    }

    // Corpo exacto que POST /auth/register espera.
    const payload: RegisterInput = {
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      email: values.email.trim(),
      phone_number: normalizePhone(values.phone_number),
      password: values.password,
    };

    setPending(true);
    try {
      await register(payload);
    } catch (err) {
      setPending(false);
      if (isApiError(err) && err.status === 409) {
        // ConflictError("user already exist"): o email já tem conta.
        setErrors({ email: "Já existe uma conta com este email. Entre ou use outro email." });
        focusField("email");
        return;
      }
      if (isApiError(err) && err.status === 422) {
        // Os nomes dos campos da API são os mesmos do formulário.
        const api = err.fieldErrors;
        const mapped: FieldErrors<RegisterField> = {};
        for (const key of ["first_name", "last_name", "email", "phone_number", "password"] as const) {
          if (api[key]) mapped[key] = api[key];
        }
        setErrors(mapped);
        const firstApi = Object.keys(mapped)[0];
        if (firstApi) {
          focusField(firstApi);
          return;
        }
      }
      setFormError(describeError(err));
      return;
    }

    // Conta criada: limpa os campos e mostra a mensagem de sucesso.
    formRef.current?.reset();
    setPassword("");
    setErrors({});
    setPending(false);
    setCreated(true);
  }

  function clearError(field: RegisterField) {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <AuthSheet
      eyebrow="Nova conta"
      title="Criar conta"
      footer={
        <p className="text-text-secondary">
          Já tem conta?{" "}
          <Link href="/login" className="font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-gold-hover">
            Entrar
          </Link>
        </p>
      }
    >
      {formError && <FormNotice tone="error">{formError}</FormNotice>}
      {created && (
        <div
          ref={successRef}
          tabIndex={-1}
          role="status"
          className="mb-6 border-l-4 border-emerald-700 bg-emerald-50 px-4 py-3 text-base text-emerald-900 outline-none"
        >
          <p className="font-semibold">Conta criada com sucesso.</p>
          <p className="mt-1">
            Para entrar, faça login com o seu email e palavra-passe. Vamos abrir a página de login dentro de{" "}
            {REDIRECT_SECONDS} segundos.
          </p>
          <Link
            href={LOGIN_AFTER_REGISTER}
            replace
            className="mt-2 inline-block font-semibold text-emerald-900 underline underline-offset-4"
          >
            Ir para o login agora
          </Link>
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={pending}>
        <Section number="1" title="Dados pessoais">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field
              name="first_name"
              label="Nome"
              autoComplete="given-name"
              required
              minLength={LIMITS.first_name.min}
              maxLength={LIMITS.first_name.max}
              error={errors.first_name}
              onChange={() => clearError("first_name")}
            />
            <Field
              name="last_name"
              label="Apelido"
              autoComplete="family-name"
              required
              minLength={LIMITS.last_name.min}
              maxLength={LIMITS.last_name.max}
              error={errors.last_name}
              onChange={() => clearError("last_name")}
            />
          </div>
          <Field
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={LIMITS.email.max}
            error={errors.email}
            onChange={() => clearError("email")}
          />
          <Field
            name="phone_number"
            type="tel"
            label="Telefone"
            prefix="+244"
            autoComplete="tel-national"
            inputMode="numeric"
            placeholder="923 000 000"
            required
            maxLength={11}
            hint="9 dígitos, sem o indicativo do país."
            error={errors.phone_number}
            onChange={() => clearError("phone_number")}
          />
        </Section>

        <Section number="2" title="Palavra-passe">
          <PasswordField
            name="password"
            label="Palavra-passe"
            autoComplete="new-password"
            required
            minLength={LIMITS.password.min}
            error={errors.password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearError("password");
            }}
            hint={
              <ul aria-label="Requisitos da palavra-passe" className="mt-1 space-y-1">
                <Check ok={password.length >= LIMITS.password.min}>
                  Pelo menos {LIMITS.password.min} caracteres
                </Check>
              </ul>
            }
          />
          <PasswordField
            name="password_confirm"
            label="Repetir palavra-passe"
            autoComplete="new-password"
            required
            error={errors.password_confirm}
            onChange={() => clearError("password_confirm")}
          />
        </Section>

        <div className="pt-2">
          <SubmitButton pending={pending || created}>{pending ? "A criar a conta…" : "Criar conta"}</SubmitButton>
        </div>
        <p className="mt-4 text-sm text-text-secondary">
          Depois de criar a conta, pode registar obras ou aceitar convites para obras de outras equipas.
        </p>
      </form>
    </AuthSheet>
  );
}

function Section({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="mb-8 sm:grid sm:grid-cols-[1.75rem_minmax(0,1fr)] sm:gap-x-3">
      <span aria-hidden className="hidden font-serif text-2xl leading-none font-semibold text-brand-gold-hover sm:block">
        {number}
      </span>
      <div>
        <legend className="flex items-baseline gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-brand-navy">
          <span aria-hidden className="font-serif text-2xl leading-none font-semibold tracking-normal text-brand-gold-hover sm:hidden">
            {number}
          </span>
          {title}
        </legend>
        <div className="mt-5 space-y-6">{children}</div>
      </div>
    </fieldset>
  );
}

/** Linha da lista de requisitos: caixa quadrada que fica marcada quando cumprido. */
function Check({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <li className={cn("flex items-center gap-2", ok ? "text-emerald-800" : "text-text-secondary")}>
      <span
        aria-hidden
        className={cn(
          "flex h-4 w-4 shrink-0 items-center justify-center border-2",
          ok ? "border-emerald-700 bg-emerald-700 text-white" : "border-border-strong bg-surface",
        )}
      >
        {ok && (
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M2 6.5 5 9l5-6" />
          </svg>
        )}
      </span>
      {children}
      <span className="sr-only">{ok ? "(cumprido)" : "(por cumprir)"}</span>
    </li>
  );
}
