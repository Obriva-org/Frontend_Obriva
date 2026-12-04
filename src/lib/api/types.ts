
/** Corpo de erro único de toda a API. */
export type ApiErrorBody = {
  error: true;
  code?: string;
  message: string;
  status_code: number;
  details?: unknown;
};

/** Um campo inválido num 422, no formato previsto no contrato (`details`). */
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

/** Erro de validação no formato padrão do FastAPI (o que a API devolve hoje num 422). */
export type FastApiValidationError = {
  detail: { loc: (string | number)[]; msg: string; type: string }[];
};

export type PageParams = {
  page?: number;
  size?: number;
};

/* ---------------------------- Identidade ----------------------------
 * Alinhado com Backend_Obriva, app/modules/identy/schemas.py (commit 6fbec8f).
 */

/** GET /auth/me (UserProfileResponse). */
export type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
};

/** POST /auth/register e PATCH /auth/me (RegisterResponse). */
export type RegisterResponse = {
  id: number;
  email: string;
  created_at: string;
  updated_at: string | null;
};

/** POST /auth/login (TokenResponse). `expire_at` é o fim do access token, em segundos Unix. */
export type TokenPair = {
  access_token: string;
  refresh_token: string;
  expire_at: number;
};

/**
 * POST /auth/register (RegisterCreate). Limites do backend:
 * first_name 3–15, last_name 3–30, email 12–100, phone_number 9 dígitos, password ≥ 8.
 */
export type RegisterInput = {
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  password: string;
};

/** Dados do login. A API recebe-os como formulário OAuth2 (username = email). */
export type LoginInput = {
  email: string;
  password: string;
};

/** PATCH /auth/me (UserUpdate): todos os campos são opcionais. */
export type UpdateMeInput = Partial<RegisterInput>;
