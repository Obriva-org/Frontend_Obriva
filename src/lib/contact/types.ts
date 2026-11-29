/** Tipos partilhados entre o formulário de contacto e a Server Action. */

export const SUBJECTS = [
  { value: "informacao", label: "Pedido de informação" },
  { value: "obra-piloto", label: "Obra-piloto" },
  { value: "parceria", label: "Parceria" },
  { value: "outro", label: "Outro assunto" },
] as const;

export const PHASES = [
  { value: "planeamento", label: "Em planeamento" },
  { value: "execucao", label: "Em execução" },
  { value: "outra", label: "Outra" },
] as const;

export type ContactField =
  | "name"
  | "company"
  | "email"
  | "phone"
  | "subject"
  | "projectName"
  | "province"
  | "phase"
  | "teamSize"
  | "message"
  | "consent";

export type ContactValues = Partial<Record<ContactField, string>>;

export type ContactState =
  | { status: "idle" }
  | {
      status: "error";
      message: string;
      errors: Partial<Record<ContactField, string>>;
      values: ContactValues;
    }
  | { status: "success"; reference: string; name: string; email: string };

export const MESSAGE_MAX = 2000;
