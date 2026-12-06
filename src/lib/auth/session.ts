import { isApiError } from "@/lib/api/errors";

/** Para onde vai quem entra sem destino pedido. */
export const HOME_AFTER_LOGIN = "/projects";

/**
 * Aceita só caminhos internos em `?next=`. Recusa URLs absolutas e "//host",
 * que levariam quem entra para outro site depois do login.
 */
export function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return HOME_AFTER_LOGIN;
  if (next.startsWith("/login") || next.startsWith("/register")) return HOME_AFTER_LOGIN;
  return next;
}

/** Endereço do login que volta a `path` depois de entrar. */
export function loginUrl(path: string, reason?: "expired"): string {
  const params = new URLSearchParams({ next: path });
  if (reason) params.set("reason", reason);
  return `/login?${params.toString()}`;
}

/**
 * Texto para mostrar a quem usa a aplicação. A API responde em inglês
 * (ex.: "user already exist"), por isso cada ecrã trata os estados que
 * conhece e o resto cai aqui, em português.
 */
export function describeError(err: unknown): string {
  if (isApiError(err)) {
    if (err.isNetworkError) return err.message;
    if (err.status >= 500) return "O servidor encontrou um erro. Tente de novo dentro de alguns minutos.";
    return `Não foi possível concluir o pedido (erro ${err.status}). Tente de novo.`;
  }
  return "Ocorreu um erro inesperado. Tente de novo.";
}
