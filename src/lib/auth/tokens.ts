import type { TokenPair } from "@/lib/api/types";


const ACCESS_KEY = "obriva.access_token";
const REFRESH_KEY = "obriva.refresh_token";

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

export function setTokens(tokens: TokenPair): void {
  const s = storage();
  if (!s) return;
  try {
    s.setItem(ACCESS_KEY, tokens.access_token);
    s.setItem(REFRESH_KEY, tokens.refresh_token);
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
