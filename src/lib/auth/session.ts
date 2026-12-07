import { isApiError } from "@/lib/api/errors";

export const HOME_AFTER_LOGIN = "/projects";

/** Só caminhos internos: "//host" ou URLs absolutas levariam para outro site depois do login. */
export function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return HOME_AFTER_LOGIN;
  if (next.startsWith("/login") || next.startsWith("/register")) return HOME_AFTER_LOGIN;
  return next;
}

export function loginUrl(path: string, reason?: "expired"): string {
  const params = new URLSearchParams({ next: path });
  if (reason) params.set("reason", reason);
  return `/login?${params.toString()}`;
}

/** A API responde em inglês e sem `code`: o texto mostrado é sempre nosso. */
export function describeError(err: unknown): string {
  if (isApiError(err)) {
    if (err.isNetworkError) return err.message;
    if (err.status >= 500) return "O servidor encontrou um erro. Tente de novo dentro de alguns minutos.";
    return `Não foi possível concluir o pedido (erro ${err.status}). Tente de novo.`;
  }
  return "Ocorreu um erro inesperado. Tente de novo.";
}
