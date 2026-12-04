"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AuthSheet, Field, FormNotice, PasswordField, SubmitButton } from "@/components/auth/AuthFields";
import {
  PASSWORD_MIN,
  passwordChecks,
  validateRegister,
  type FieldErrors,
  type RegisterField,
} from "@/lib/auth/validation";
import { cn } from "@/lib/utils/cn";

/*
 * Formulário de registo. Os nomes dos campos são os do RegisterInput da API
 * (full_name, email, phone, password). Valida no cliente; a ligação a
 * POST /auth/register entra numa etapa seguinte.
 */
export function RegisterForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors<RegisterField>>({});
  const [password, setPassword] = useState("");
  const [ready, setReady] = useState(false);
  const checks = passwordChecks(password);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values = {
      full_name: String(data.get("full_name") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      password: String(data.get("password") ?? ""),
      password_confirm: String(data.get("password_confirm") ?? ""),
    };
    const found = validateRegister(values);
    setErrors(found);
    setReady(Object.keys(found).length === 0);

    const first = Object.keys(found)[0];
    if (first) formRef.current?.querySelector<HTMLInputElement>(`#campo-${first}`)?.focus();
    // TODO(F04): chamar authApi.register({ full_name, email, phone, password }) e seguir para o login.
  }

  function clearError(field: RegisterField) {
    setReady(false);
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
      {ready && (
        <FormNotice tone="info">
          Os dados estão preenchidos correctamente. A criação da conta fica disponível quando a ligação à API for
          activada.
        </FormNotice>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <Section number="1" title="Dados pessoais">
          <Field
            name="full_name"
            label="Nome completo"
            autoComplete="name"
            required
            error={errors.full_name}
            onChange={() => clearError("full_name")}
          />
          <Field
            name="email"
            type="email"
            label="Email"
            autoComplete="email"
            inputMode="email"
            required
            error={errors.email}
            onChange={() => clearError("email")}
          />
          <Field
            name="phone"
            type="tel"
            label="Telefone"
            optional
            autoComplete="tel"
            inputMode="tel"
            placeholder="+244 9__ ___ ___"
            error={errors.phone}
            onChange={() => clearError("phone")}
          />
        </Section>

        <Section number="2" title="Palavra-passe">
          <PasswordField
            name="password"
            label="Palavra-passe"
            autoComplete="new-password"
            required
            error={errors.password}
            onChange={(e) => {
              setPassword(e.target.value);
              clearError("password");
            }}
            hint={
              <ul aria-label="Requisitos da palavra-passe" className="mt-1 space-y-1">
                <Check ok={checks.length}>Pelo menos {PASSWORD_MIN} caracteres</Check>
                <Check ok={checks.letter}>Pelo menos uma letra</Check>
                <Check ok={checks.number}>Pelo menos um número</Check>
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
          <SubmitButton>Criar conta</SubmitButton>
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
    <fieldset className="mb-8 grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3">
      <span aria-hidden className="font-serif text-2xl leading-none font-semibold text-brand-gold-hover">
        {number}
      </span>
      <div>
        <legend className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-navy">{title}</legend>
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
