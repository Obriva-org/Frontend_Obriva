/*
 * Validações dos formulários de login e registo, no cliente. A API valida de
 * novo: estas regras servem para dar resposta imediata a quem preenche.
 * Regra da palavra-passe a confirmar com o backend (/docs).
 */

export const PASSWORD_MIN = 8;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export type LoginField = "email" | "password";
export type RegisterField = "full_name" | "email" | "phone" | "password" | "password_confirm";

export function validateLogin(values: Record<LoginField, string>): FieldErrors<LoginField> {
  const errors: FieldErrors<LoginField> = {};
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Indique o seu email, por exemplo nome@empresa.ao.";
  if (!values.password) errors.password = "Indique a sua palavra-passe.";
  return errors;
}

export function validateRegister(values: Record<RegisterField, string>): FieldErrors<RegisterField> {
  const errors: FieldErrors<RegisterField> = {};
  if (values.full_name.trim().split(/\s+/).filter(Boolean).length < 2)
    errors.full_name = "Indique o nome e o apelido.";
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Indique um email válido, por exemplo nome@empresa.ao.";
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
    errors.phone = "Indique um número de telefone válido.";
  const pw = passwordChecks(values.password);
  if (!pw.length || !pw.letter || !pw.number)
    errors.password = `Use pelo menos ${PASSWORD_MIN} caracteres, com letras e números.`;
  if (!values.password_confirm) errors.password_confirm = "Repita a palavra-passe.";
  else if (values.password_confirm !== values.password) errors.password_confirm = "As palavras-passe não coincidem.";
  return errors;
}

/** Requisitos da palavra-passe, para a lista de verificação do registo. */
export function passwordChecks(password: string) {
  return {
    length: password.length >= PASSWORD_MIN,
    letter: /[A-Za-zÀ-ÿ]/.test(password),
    number: /\d/.test(password),
  };
}
