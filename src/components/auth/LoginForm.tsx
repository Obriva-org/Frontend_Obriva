"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { AuthSheet, Field, FormNotice, PasswordField, SubmitButton } from "@/components/auth/AuthFields";
import { validateLogin, type FieldErrors, type LoginField } from "@/lib/auth/validation";

/*
 * Formulário de login. Valida no cliente; a ligação à API (POST /auth/login,
 * guardar tokens e ir para /projects) entra numa etapa seguinte.
 */
export function LoginForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors<LoginField>>({});
  const [ready, setReady] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const values = {
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
    };
    const found = validateLogin(values);
    setErrors(found);
    setReady(Object.keys(found).length === 0);

    const first = Object.keys(found)[0];
    if (first) formRef.current?.querySelector<HTMLInputElement>(`#campo-${first}`)?.focus();
    // TODO(F04): authApi.login(values) — envia o email como `username` (formulário OAuth2),
    // guarda os tokens e redirecciona. Um 401 = email ou palavra-passe incorrectos.
  }

  function clearError(field: LoginField) {
    setReady(false);
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <AuthSheet
      eyebrow="Acesso à área da obra"
      title="Entrar"
      footer={
        <p className="text-text-secondary">
          Ainda não tem conta?{" "}
          <Link href="/register" className="font-semibold text-brand-navy underline underline-offset-4 hover:text-brand-gold-hover">
            Criar conta
          </Link>
        </p>
      }
    >
      {ready && (
        <FormNotice tone="info">
          Os dados estão preenchidos correctamente. A entrada fica disponível quando a ligação à API for activada.
        </FormNotice>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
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
        <PasswordField
          name="password"
          label="Palavra-passe"
          autoComplete="current-password"
          required
          error={errors.password}
          onChange={() => clearError("password")}
          aside={
            <Link
              href="/forgot-password"
              className="text-sm font-semibold text-brand-navy underline-offset-4 hover:underline"
            >
              Esqueceu-se?
            </Link>
          }
        />
        <div className="pt-2">
          <SubmitButton>Entrar</SubmitButton>
        </div>
      </form>
    </AuthSheet>
  );
}
