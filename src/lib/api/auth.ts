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


export function register(input: RegisterInput, signal?: AbortSignal): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>("/auth/register", { method: "POST", json: input, auth: false, signal });
}

/** Formulário OAuth2 do FastAPI: urlencoded, com o email no campo `username`. */
export function login(input: LoginInput, signal?: AbortSignal): Promise<TokenPair> {
  return apiRequest<TokenPair>("/auth/login", {
    method: "POST",
    urlencoded: { username: input.email, password: input.password },
    auth: false,
    signal,
  });
}

/** Só local: sem POST /auth/logout (B08), o refresh token continua válido no servidor até expirar. */
export function logout(): void {
  clearTokens();
}

export function getMe(signal?: AbortSignal): Promise<User> {
  return apiRequest<User>("/auth/me", { signal });
}

export function updateMe(input: UpdateMeInput): Promise<RegisterResponse> {
  return apiRequest<RegisterResponse>("/auth/me", { method: "PATCH", json: input });
}
