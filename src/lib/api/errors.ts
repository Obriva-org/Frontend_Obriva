import type { ApiErrorBody, FieldIssue } from "@/lib/api/types";

/** Códigos gerados pelo próprio cliente, quando não há resposta da API. */
export type ClientErrorCode = "NETWORK_ERROR" | "TIMEOUT" | "INVALID_RESPONSE";

/**
 * Erro tipado de qualquer chamada à API. Os ecrãs decidem o que mostrar pelo
 * `status` e pelo `code` (ex.: 409 + "LAST_DIRECTOR"), nunca pelo texto.
 */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: unknown;

  constructor(params: { status: number; code: string; message: string; details?: unknown }) {
    super(params.message);
    this.name = "ApiError";
    this.status = params.status;
    this.code = params.code;
    this.details = params.details ?? null;
  }

  /** Erros 422 com a lista de campos inválidos, indexada pelo nome do campo. */
  get fieldErrors(): Record<string, string> {
    const out: Record<string, string> = {};
    if (!Array.isArray(this.details)) return out;
    for (const item of this.details as unknown[]) {
      if (isFieldIssue(item)) out[item.field] = item.message;
    }
    return out;
  }

  get isNetworkError(): boolean {
    return this.status === 0;
  }
}

export function isApiError(value: unknown): value is ApiError {
  return value instanceof ApiError;
}

function isFieldIssue(value: unknown): value is FieldIssue {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as FieldIssue).field === "string" &&
    typeof (value as FieldIssue).message === "string"
  );
}

function isApiErrorBody(value: unknown): value is ApiErrorBody {
  return (
    typeof value === "object" &&
    value !== null &&
    (value as ApiErrorBody).error === true &&
    typeof (value as ApiErrorBody).message === "string"
  );
}

/** Mensagens por omissão, em português, quando a API não manda nenhuma. */
const DEFAULT_MESSAGES: Record<number, string> = {
  400: "O pedido não é válido.",
  401: "A sessão expirou. Entre de novo.",
  403: "Não tem permissão para esta acção nesta obra.",
  404: "Não encontrámos o que procura.",
  409: "A operação entra em conflito com o estado actual.",
  413: "O ficheiro é demasiado grande.",
  415: "Formato de ficheiro não permitido.",
  422: "Há campos por corrigir.",
};

/** Converte uma resposta HTTP de erro num ApiError, aceite qualquer formato. */
export async function toApiError(res: Response): Promise<ApiError> {
  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    // Corpo vazio ou não-JSON (ex.: erro do proxy): fica a mensagem por omissão.
  }

  if (isApiErrorBody(body)) {
    return new ApiError({
      status: res.status,
      code: body.code ?? `HTTP_${res.status}`,
      message: body.message,
      details: body.details,
    });
  }

  return new ApiError({
    status: res.status,
    code: `HTTP_${res.status}`,
    message: DEFAULT_MESSAGES[res.status] ?? "Ocorreu um erro inesperado. Tente de novo.",
    details: body,
  });
}

export function clientError(code: ClientErrorCode, cause?: unknown): ApiError {
  const messages: Record<ClientErrorCode, string> = {
    NETWORK_ERROR: "Não foi possível ligar ao servidor. Verifique a ligação à internet.",
    TIMEOUT: "O servidor demorou demasiado a responder. Tente de novo.",
    INVALID_RESPONSE: "O servidor enviou uma resposta inesperada.",
  };
  return new ApiError({ status: 0, code, message: messages[code], details: cause ?? null });
}
