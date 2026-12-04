import { apiRequest } from "@/lib/api/client";
import type { LoginInput, RegisterInput, TokenPair, UpdateMeInput, User } from "@/lib/api/types";
import { getRefreshToken } from "@/lib/auth/tokens";

/*
 * Endpoints de identidade (contrato, secção 8). Estas funções só falam com a
 * API: guardar ou apagar os tokens é responsabilidade da sessão (F04/F06),
 * com setTokens/clearTokens de "@/lib/auth/tokens".
 */

/** POST /auth/register — cria a conta. Já existe na API. */
export function register(input: RegisterInput, signal?: AbortSignal): Promise<User> {
  return apiRequest<User>("/auth/register", { method: "POST", json: input, auth: false, signal });
}

/** POST /auth/login — devolve o par de tokens. Já existe na API. */
export function login(input: LoginInput, signal?: AbortSignal): Promise<TokenPair> {
  return apiRequest<TokenPair>("/auth/login", { method: "POST", json: input, auth: false, signal });
}

/** POST /auth/logout — invalida o refresh token actual. Previsto para 4 Dez. */
export function logout(): Promise<void> {
  return apiRequest<void>("/auth/logout", {
    method: "POST",
    json: { refresh_token: getRefreshToken() },
  });
}

/** GET /auth/me — perfil da conta autenticada. Já existe na API. */
export function getMe(signal?: AbortSignal): Promise<User> {
  return apiRequest<User>("/auth/me", { signal });
}

/** PATCH /auth/me — actualiza o perfil. Já existe na API. */
export function updateMe(input: UpdateMeInput): Promise<User> {
  return apiRequest<User>("/auth/me", { method: "PATCH", json: input });
}
