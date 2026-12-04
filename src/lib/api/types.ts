/*
 * Tipos do contrato da API (documento de alinhamento, secções 6 e 8).
 * Os nomes dos campos seguem as tabelas em inglês. O /docs do FastAPI é a
 * referência final: quando um payload mudar lá, actualiza-se aqui.
 */

/** Corpo de erro único de toda a API. */
export type ApiErrorBody = {
  error: true;
  code?: string;
  message: string;
  status_code: number;
  details?: unknown;
};

/** Um campo inválido num 422 (formato de `details`). */
export type FieldIssue = {
  field: string;
  message: string;
};

/** Resposta paginada: `?page=1&size=20` (máximo 100). */
export type Page<T> = {
  items: T[];
  total: number;
  page: number;
  size: number;
};

export type PageParams = {
  page?: number;
  size?: number;
};

/* ---------------------------- Identidade ---------------------------- */

export type User = {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  is_active: boolean;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
};

export type TokenPair = {
  access_token: string;
  refresh_token: string;
  token_type: "bearer";
};

export type RegisterInput = {
  full_name: string;
  email: string;
  password: string;
  phone?: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type UpdateMeInput = Partial<Pick<User, "full_name" | "email" | "phone">>;
