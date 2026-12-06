import { apiRequest } from "@/lib/api/client";
import type {
  LoginInput,
  RegisterInput,
  RegisterResponse,
  TokenPair,
  UpdateMeInput,
  User,
} from "@/lib/api/types";
import { clearTokens } from "@/lib/auth/tokens";


/** POST /auth/register — cria a conta (201). Já existe na API. */
export function register(input: RegisterInput, signal?: AbortSignal): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>("/auth/register", { method: "POST", json: input, auth: false, signal });
}

/**
 * POST /auth/login — devolve os tokens. Já existe na API.
 * A API usa o formulário OAuth2 do FastAPI: x-www-form-urlencoded, com o email
 * no campo `username`. Email inexistente dá 404 ("user not found") e
 * palavra-passe errada dá 401: o ecrã mostra a mesma mensagem para os dois.
 */
export function login(input: LoginInput, signal?: AbortSignal): Promise<TokenPair> {
  return apiRequest<TokenPair>("/auth/login", {
    method: "POST",
    urlencoded: { username: input.email, password: input.password },
    auth: false,
    signal,
  });
}

/**
 * Termina a sessão neste browser, apagando os tokens.
 * A API ainda não tem POST /auth/logout (B08), por isso o refresh token não é
 * invalidado no servidor: expira sozinho ao fim de 7 dias.
 */
export function logout(): void {
  clearTokens();
}

/** GET /auth/me — perfil da conta autenticada. Já existe na API. */
export function getMe(signal?: AbortSignal): Promise<User> {
  return apiRequest<User>("/auth/me", { signal });
}

/** PATCH /auth/me — actualiza o perfil; devolve id, email e datas. Já existe na API. */
export function updateMe(input: UpdateMeInput): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>("/auth/me", { method: "PATCH", json: input });
}
