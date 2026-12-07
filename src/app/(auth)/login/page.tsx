import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthSheet } from "@/components/auth/AuthFields";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entre na sua conta Obriva para acompanhar as suas obras.",
};

export default function LoginPage() {
  // useSearchParams no formulário exige Suspense com Cache Components.
  return (
    <Suspense
      fallback={
        <AuthSheet eyebrow="Acesso à área da obra" title="Entrar">
          <p role="status" className="text-text-secondary">
            A preparar o formulário…
          </p>
        </AuthSheet>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
