import { getApiUrl, REQUEST_TIMEOUT_MS } from "@/lib/api/config";
import { ApiError, clientError, toApiError } from "@/lib/api/errors";
import type { TokenPair } from "@/lib/api/types";
import { clearTokens, getAccessToken, getRefreshToken, setTokens } from "@/lib/auth/tokens";


export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type QueryValue = string | number | boolean | null | undefined;

export type RequestOptions = {
  method?: HttpMethod;
  /** Parâmetros de query; valores null, undefined ou "" são omitidos. */
  query?: Record<string, QueryValue>;
  /** Corpo JSON. Não usar junto com `form`. */
  json?: unknown;
  /** Corpo multipart (fotografias, documentos). */
  form?: FormData;
  /** Corpo application/x-www-form-urlencoded (ex.: login OAuth2). */
  urlencoded?: Record<string, string>;
  /** Envia o token de acesso. Por omissão, true. */
  auth?: boolean;
  signal?: AbortSignal;
  timeoutMs?: number;
};

/* ------------------------- Sessão expirada -------------------------- */

type UnauthorizedHandler = () => void;

function defaultUnauthorizedHandler() {
  if (typeof window === "undefined") return;
  const { pathname, search } = window.location;
  if (pathname.startsWith("/login")) return;
  const next = encodeURIComponent(pathname + search);
  // Fora de um componente não há router; e com a sessão expirada um
  // recarregamento completo é o que se quer (limpa o estado em memória).
  // A F06 pode trocar isto por router.push via setUnauthorizedHandler.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.assign(`/login?next=${next}`);
}

let unauthorizedHandler: UnauthorizedHandler = defaultUnauthorizedHandler;

/** Substitui o que acontece quando a sessão não pode ser renovada (usado na F06). */
export function setUnauthorizedHandler(handler: UnauthorizedHandler): void {
  unauthorizedHandler = handler;
}

/* ---------------------------- Renovação ----------------------------- */

// /auth/refresh ainda não existe na API (B08): até lá, a renovação falha e
// o 401 leva ao login, que é o comportamento correcto.
// Uma só renovação de cada vez: pedidos que recebem 401 em simultâneo
// esperam pela mesma promessa em vez de gastarem o refresh token várias vezes.
let refreshing: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  refreshing ??= (async () => {
    try {
      const tokens = await send<TokenPair>("/auth/refresh", {
        method: "POST",
        json: { refresh_token: refreshToken },
        auth: false,
      });
      setTokens(tokens);
      return tokens.access_token;
    } catch {
      return null;
    } finally {
      refreshing = null;
    }
  })();

  return refreshing;
}

/* ------------------------------ Pedido ------------------------------ */

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const url = new URL(getApiUrl() + (path.startsWith("/") ? path : `/${path}`));
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === null || value === undefined || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

/** Faz um pedido sem tentar renovar a sessão. */
async function send<T>(path: string, options: RequestOptions, accessToken?: string | null): Promise<T> {
  const { method = "GET", query, json, form, urlencoded, signal, timeoutMs = REQUEST_TIMEOUT_MS } = options;

  const headers = new Headers({ Accept: "application/json" });
  let body: BodyInit | undefined;
  if (urlencoded) {
    headers.set("Content-Type", "application/x-www-form-urlencoded");
    body = new URLSearchParams(urlencoded).toString();
  } else if (form) {
    body = form; // o browser define o Content-Type com o boundary
  } else if (json !== undefined) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(json);
  }
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  // Fora do try: um erro de configuração (URL em falta) não pode passar por falha de rede.
  const url = buildUrl(path, query);
  const timeout = AbortSignal.timeout(timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;

  let res: Response;
  try {
    res = await fetch(url, { method, headers, body, signal: combined });
  } catch (err) {
    // Cancelado por quem chamou: deixa passar o AbortError tal como está.
    if (signal?.aborted) throw err;
    if (timeout.aborted) throw clientError("TIMEOUT", err);
    throw clientError("NETWORK_ERROR", err);
  }

  if (!res.ok) throw await toApiError(res);

  if (res.status === 204 || res.headers.get("Content-Length") === "0") {
    return undefined as T;
  }
  const text = await res.text();
  if (!text) return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch (err) {
    throw clientError("INVALID_RESPONSE", err);
  }
}

/**
 * Chamada à API. Lança sempre ApiError (ou o AbortError de quem cancelou).
 *
 * @example
 *   const me = await apiRequest<User>("/auth/me");
 *   const page = await apiRequest<Page<Project>>("/projects", { query: { status: "planning" } });
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const useAuth = options.auth ?? true;
  if (!useAuth) return send<T>(path, options);

  try {
    return await send<T>(path, options, getAccessToken());
  } catch (err) {
    if (!(err instanceof ApiError) || err.status !== 401) throw err;

    const newToken = await refreshAccessToken();
    if (!newToken) {
      clearTokens();
      unauthorizedHandler();
      throw err;
    }
    // Segunda e última tentativa: um novo 401 já não volta a renovar.
    try {
      return await send<T>(path, options, newToken);
    } catch (retryErr) {
      if (retryErr instanceof ApiError && retryErr.status === 401) {
        clearTokens();
        unauthorizedHandler();
      }
      throw retryErr;
    }
  }
}
