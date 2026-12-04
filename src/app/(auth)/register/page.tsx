import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Crie a sua conta Obriva para registar obras e convidar a equipa.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
