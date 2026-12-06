import type { TokenPair } from "@/lib/api/types";


const ACCESS_KEY = "obriva.access_token";
const REFRESH_KEY = "obriva.refresh_token";
/** Fim do access token em segundos Unix (`expire_at` de POST /auth/login). */
const EXPIRES_KEY = "obriva.access_expires_at";

type Listener = (tokens: TokenPair | null) => void;
const listeners = new Set<Listener>();

function storage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    // Navegação privada ou armazenamento bloqueado.
    return null;
  }
}

export function getAccessToken(): string | null {
  return storage()?.getItem(ACCESS_KEY) ?? null;
}

export function getRefreshToken(): string | null {
  return storage()?.getItem(REFRESH_KEY) ?? null;
}

/** Segundos Unix em que o access token expira, ou null se não houver. */
export function getAccessExpiry(): number | null {
  const raw = storage()?.getItem(EXPIRES_KEY);
  const value = raw ? Number(raw) : NaN;
  return Number.isFinite(value) ? value : null;
}

/**
 * Há um access token ainda dentro da validade? Sem /auth/refresh na API (B08),
 * um token expirado obriga a entrar de novo.
 */
export function hasValidSession(): boolean {
  if (!getAccessToken()) return false;
  const expiry = getAccessExpiry();
  return expiry === null || expiry * 1000 > Date.now();
}

export function setTokens(tokens: TokenPair): void {
  const s = storage();
  if (!s) return;
  try {
    s.setItem(ACCESS_KEY, tokens.access_token);
    s.setItem(REFRESH_KEY, tokens.refresh_token);
    s.setItem(EXPIRES_KEY, String(tokens.expire_at));
  } catch {
    return;
  }
  listeners.forEach((fn) => fn(tokens));
}

export function clearTokens(): void {
  const s = storage();
  try {
    s?.removeItem(ACCESS_KEY);
    s?.removeItem(REFRESH_KEY);
    s?.removeItem(EXPIRES_KEY);
  } catch {
    // Nada a fazer: os tokens já não estão acessíveis.
  }
  listeners.forEach((fn) => fn(null));
}

/** Avisa quando os tokens mudam (login, renovação, logout). Devolve o cancelamento. */
export function onTokensChange(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
