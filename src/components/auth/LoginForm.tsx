"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { AuthSheet, Field, FormNotice, PasswordField, SubmitButton } from "@/components/auth/AuthFields";
import { login } from "@/lib/api/auth";
import { isApiError } from "@/lib/api/errors";
import { describeError, safeNext } from "@/lib/auth/session";
import { hasValidSession, setTokens } from "@/lib/auth/tokens";
import { validateLogin, type FieldErrors, type LoginField } from "@/lib/auth/validation";

/*
 * Login contra POST /auth/login (formulário OAuth2 do FastAPI): o email vai no
 * campo `username`, em x-www-form-urlencoded. A resposta traz access_token,
 * refresh_token e expire_at, que ficam no localStorage (decisão do MVP 1).
 *
 * A API responde 404 quando o email não existe e 401 quando a palavra-passe
 * está errada. O ecrã mostra a mesma mensagem nos dois casos, para não revelar
 * que emails têm conta.
 *
 * Sem link "Esqueceu-se?": POST /auth/forgot-password ainda não existe na API.
 */
export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const notice = noticeFor(searchParams);

  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors<LoginField>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  // Com Cache Components, o Next esconde a página em vez de a desmontar (React
  // Activity) e devolve-a como estava. Um formulário de login tem de voltar
  // sempre vazio (ex.: depois de terminar sessão), por isso limpa-se aqui,
  // no momento em que a página é escondida.
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => {
      form?.reset();
      setErrors({});
      setFormError(null);
      setPending(false);
    };
  }, []);

  // Quem já tem sessão válida não precisa de voltar a entrar.
  useEffect(() => {
    if (hasValidSession()) router.replace(next);
  }, [router, next]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    const values = {
      email: String(data.get("email") ?? "").trim(),
      password: String(data.get("password") ?? ""),
    };
    const found = validateLogin(values);
    setErrors(found);
    setFormError(null);

    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLInputElement>(`#campo-${first}`)?.focus();
      return;
    }

    setPending(true);
    try {
      const tokens = await login(values);
      setTokens(tokens);
      router.replace(next);
      // `pending` fica activo até a navegação acontecer.
    } catch (err) {
      setPending(false);
      if (isApiError(err) && (err.status === 401 || err.status === 404)) {
        setFormError("Email ou palavra-passe incorrectos.");
        formRef.current?.querySelector<HTMLInputElement>("#campo-password")?.select();
        return;
      }
      if (isApiError(err) && err.status === 422) {
        // A API chama `username` ao campo do email.
        const api = err.fieldErrors;
        const mapped: FieldErrors<LoginField> = {};
        if (api.username) mapped.email = api.username;
        if (api.password) mapped.password = api.password;
        setErrors(mapped);
        if (Object.keys(mapped).length > 0) return;
      }
      setFormError(describeError(err));
    }
  }

  function clearError(field: LoginField) {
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
      {formError ? (
        <FormNotice tone="error">{formError}</FormNotice>
      ) : (
        notice && <FormNotice tone="info">{notice}</FormNotice>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6" aria-busy={pending}>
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
        />
        <div className="pt-2">
          <SubmitButton pending={pending}>{pending ? "A entrar…" : "Entrar"}</SubmitButton>
        </div>
      </form>
    </AuthSheet>
  );
}

function noticeFor(params: URLSearchParams): string | null {
  if (params.get("registered") === "1") return "Conta criada. Entre com o seu email e palavra-passe.";
  if (params.get("reason") === "expired") return "A sessão terminou. Entre de novo para continuar.";
  if (params.get("next")) return "Entre na sua conta para continuar.";
  return null;
}
