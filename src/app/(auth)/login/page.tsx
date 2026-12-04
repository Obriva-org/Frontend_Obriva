import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entre na sua conta Obriva para acompanhar as suas obras.",
};

export default function LoginPage() {
  return <LoginForm />;
}
