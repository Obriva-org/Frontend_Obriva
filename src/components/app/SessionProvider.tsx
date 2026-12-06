"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { getMe, logout as clearSession } from "@/lib/api/auth";
import { isApiError } from "@/lib/api/errors";
import type { User } from "@/lib/api/types";
import { describeError, loginUrl } from "@/lib/auth/session";
import { getAccessExpiry, hasValidSession, onTokensChange } from "@/lib/auth/tokens";

/*
 * Rota protegida da área autenticada.
 *
 * Os tokens estão no localStorage (decisão do MVP 1), que o servidor não vê;
 * por isso a verificação é feita no browser, antes de mostrar qualquer ecrã:
 *   1. sem access token, ou com ele expirado → login, com ?next= para voltar;
 *   2. com token → GET /auth/me; a API confirma o token e devolve o perfil;
 *   3. 401 → o cliente HTTP apaga os tokens e manda para o login.
 * Sem POST /auth/refresh (B08), a sessão acaba quando o access token expira
 * (30 minutos); um temporizador manda para o login nesse momento.
 */

type SessionValue = {
  user: User;
  logout: () => void;
};

const SessionContext = createContext<SessionValue | null>(null);

/** Utilizador autenticado e logout. Só funciona dentro da área autenticada. */
export function useSession(): SessionValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession tem de ser usado dentro de <SessionProvider>.");
  return value;
}

type State = { status: "checking" } | { status: "ready"; user: User } | { status: "error"; message: string };

function currentPath(): string {
  return window.location.pathname + window.location.search;
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<State>({ status: "checking" });
  const [attempt, setAttempt] = useState(0);
  // Logout pedido aqui: vai para /login sem ?next=.
  const loggingOut = useRef(false);

  const goToLogin = useCallback(
    (reason?: "expired") => {
      router.replace(loginUrl(currentPath(), reason));
    },
    [router],
  );

  // Confirma a sessão e carrega o perfil.
  useEffect(() => {
    if (!hasValidSession()) {
      const hadToken = getAccessExpiry() !== null;
      clearSession();
      goToLogin(hadToken ? "expired" : undefined);
      return;
    }

    const controller = new AbortController();
    getMe(controller.signal)
      .then((user) => setState({ status: "ready", user }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        // 401 já foi tratado pelo cliente HTTP (tokens apagados, ida para o login).
        if (isApiError(err) && err.status === 401) return;
        setState({ status: "error", message: describeError(err) });
      });
    return () => controller.abort();
  }, [attempt, goToLogin]);

  // Sessão terminada noutro sítio: logout aqui, noutro separador ou fim da validade.
  useEffect(() => {
    const stopListening = onTokensChange((tokens) => {
      if (!tokens && !loggingOut.current) goToLogin();
    });

    function onStorage(e: StorageEvent) {
      if (e.key === null || e.key === "obriva.access_token") {
        if (!hasValidSession()) goToLogin();
      }
    }
    window.addEventListener("storage", onStorage);

    let timer: number | undefined;
    const expiry = getAccessExpiry();
    if (expiry !== null) {
      // setTimeout aceita no máximo ~24,8 dias; o access token dura 30 minutos.
      const ms = Math.min(expiry * 1000 - Date.now(), 2 ** 31 - 1);
      timer = window.setTimeout(() => {
        clearSession();
        goToLogin("expired");
      }, Math.max(ms, 0));
    }

    return () => {
      stopListening();
      window.removeEventListener("storage", onStorage);
      window.clearTimeout(timer);
    };
  }, [goToLogin, state.status]);

  const logout = useCallback(() => {
    loggingOut.current = true;
    clearSession();
    router.replace("/login");
  }, [router]);

  if (state.status === "checking") {
    return (
      <div className="bg-drawing-grid flex min-h-dvh items-center justify-center px-4">
        <p role="status" className="text-lg text-text-secondary">
          A verificar a sessão…
        </p>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="bg-drawing-grid flex min-h-dvh items-center justify-center px-4">
        <div role="alert" className="w-full max-w-md border border-border-strong bg-surface p-6">
          <h1 className="font-serif text-2xl font-semibold text-brand-navy">Não foi possível abrir a sua conta</h1>
          <p className="mt-3 text-base text-text-secondary">{state.message}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setState({ status: "checking" });
                setAttempt((n) => n + 1);
              }}
              className="inline-flex h-11 items-center rounded-sm bg-brand-navy px-5 font-semibold text-white hover:bg-brand-navy-light"
            >
              Tentar de novo
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex h-11 items-center rounded-sm border border-brand-navy px-5 font-semibold text-brand-navy hover:bg-brand-navy hover:text-white"
            >
              Terminar sessão
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <SessionContext.Provider value={{ user: state.user, logout }}>{children}</SessionContext.Provider>;
}
