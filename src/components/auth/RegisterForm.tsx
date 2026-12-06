"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AuthSheet, Field, FormNotice, PasswordField, SubmitButton } from "@/components/auth/AuthFields";
import { login, register } from "@/lib/api/auth";
import { isApiError } from "@/lib/api/errors";
import type { RegisterInput } from "@/lib/api/types";
import { describeError, HOME_AFTER_LOGIN } from "@/lib/auth/session";
import { setTokens } from "@/lib/auth/tokens";
import { LIMITS, normalizePhone, validateRegister, type FieldErrors, type RegisterField } from "@/lib/auth/validation";
import { cn } from "@/lib/utils/cn";

/*
 * Registo contra POST /auth/register (RegisterCreate, JSON): first_name,
 * last_name, email, phone_number (9 dígitos, sem +244) e password. Valida no
 * cliente com os mesmos limites do backend.
 *
 * O registo devolve só id, email e datas, sem tokens. Para não pedir os dados
 * duas vezes, o ecrã entra logo a seguir com POST /auth/login; se isso falhar,
 * manda para o login com a indicação de que a conta foi criada.
 */
export function RegisterForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors<RegisterField>>({});
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function focusField(field: string) {
    formRef.current?.querySelector<HTMLInputElement>(`#campo-${field}`)?.focus();
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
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

    // Conta criada: entra com as mesmas credenciais.
    try {
      const tokens = await login({ email: payload.email, password: payload.password });
      setTokens(tokens);
      router.replace(HOME_AFTER_LOGIN);
    } catch {
      router.replace("/login?registered=1");
    }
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
          <SubmitButton pending={pending}>{pending ? "A criar a conta…" : "Criar conta"}</SubmitButton>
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
