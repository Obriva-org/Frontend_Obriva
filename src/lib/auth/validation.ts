/*
 * Validações dos formulários de login e registo, no cliente, com os mesmos
 * limites do backend (Backend_Obriva, app/modules/identy/schemas.py):
 *   RegisterCreate: first_name 3–15, last_name 3–30, email 12–100,
 *   phone_number exactamente 9 dígitos, password ≥ 8.
 *   LoginRequest (formulário OAuth2): email + password.
 * A API valida de novo; isto dá resposta imediata a quem preenche.
 */

export const LIMITS = {
  first_name: { min: 3, max: 15 },
  last_name: { min: 3, max: 30 },
  email: { min: 12, max: 100 },
  phone_number: { digits: 9 },
  password: { min: 8 },
} as const;

/** Mantido para a lista de requisitos da palavra-passe. */
export const PASSWORD_MIN = LIMITS.password.min;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export type LoginField = "email" | "password";
export type RegisterField = "first_name" | "last_name" | "email" | "phone_number" | "password" | "password_confirm";

/** Tira espaços e hífenes: a API só aceita os 9 dígitos (ex.: 923000000). */
export function normalizePhone(value: string): string {
  return value.replace(/[\s-]/g, "");
}

export function validateLogin(values: Record<LoginField, string>): FieldErrors<LoginField> {
  const errors: FieldErrors<LoginField> = {};
  if (!EMAIL_RE.test(values.email.trim())) errors.email = "Indique o seu email, por exemplo nome@empresa.ao.";
  if (!values.password) errors.password = "Indique a sua palavra-passe.";
  return errors;
}

export function validateRegister(values: Record<RegisterField, string>): FieldErrors<RegisterField> {
  const errors: FieldErrors<RegisterField> = {};
  const first = values.first_name.trim();
  const last = values.last_name.trim();
  const email = values.email.trim();
  const phone = normalizePhone(values.phone_number);

  if (first.length < LIMITS.first_name.min || first.length > LIMITS.first_name.max)
    errors.first_name = `O nome deve ter entre ${LIMITS.first_name.min} e ${LIMITS.first_name.max} caracteres.`;

  if (last.length < LIMITS.last_name.min || last.length > LIMITS.last_name.max)
    errors.last_name = `O apelido deve ter entre ${LIMITS.last_name.min} e ${LIMITS.last_name.max} caracteres.`;

  if (!EMAIL_RE.test(email)) errors.email = "Indique um email válido, por exemplo nome@empresa.ao.";
  else if (email.length < LIMITS.email.min || email.length > LIMITS.email.max)
    errors.email = `O email deve ter entre ${LIMITS.email.min} e ${LIMITS.email.max} caracteres.`;

  if (!/^\d+$/.test(phone) || phone.length !== LIMITS.phone_number.digits)
    errors.phone_number = `Indique os ${LIMITS.phone_number.digits} dígitos do telefone, sem o +244 (ex.: 923 000 000).`;

  if (values.password.length < LIMITS.password.min)
    errors.password = `A palavra-passe deve ter pelo menos ${LIMITS.password.min} caracteres.`;

  if (!values.password_confirm) errors.password_confirm = "Repita a palavra-passe.";
  else if (values.password_confirm !== values.password) errors.password_confirm = "As palavras-passe não coincidem.";

  return errors;
}
