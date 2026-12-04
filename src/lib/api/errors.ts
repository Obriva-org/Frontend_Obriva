import type { ApiErrorBody, FastApiValidationError, FieldIssue } from "@/lib/api/types";

/** Códigos gerados pelo próprio cliente, quando não há resposta da API. */
export type ClientErrorCode = "NETWORK_ERROR" | "TIMEOUT" | "INVALID_RESPONSE";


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

  /**
   * Campos inválidos de um 422, indexados pelo nome do campo da API.
   * Aceita o formato do contrato (`details: [{ field, message }]`) e o padrão
   * do FastAPI que a API usa hoje (`detail: [{ loc, msg, type }]`).
   */
  get fieldErrors(): Record<string, string> {
    const out: Record<string, string> = {};
    if (Array.isArray(this.details)) {
      for (const item of this.details as unknown[]) {
        if (isFieldIssue(item)) out[item.field] = item.message;
      }
      return out;
    }
    if (isFastApiValidationError(this.details)) {
      for (const item of this.details.detail) {
        const field = String(item.loc[item.loc.length - 1] ?? "");
        if (field && !out[field]) out[field] = translateValidation(item.type, item.msg);
      }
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

function isFastApiValidationError(value: unknown): value is FastApiValidationError {
  return (
    typeof value === "object" &&
    value !== null &&
    Array.isArray((value as FastApiValidationError).detail)
  );
}

/** Mensagens do Pydantic em português; o texto original fica como recurso. */
function translateValidation(type: string, msg: string): string {
  const map: Record<string, string> = {
    missing: "Campo obrigatório.",
    string_too_short: "Texto demasiado curto.",
    string_too_long: "Texto demasiado longo.",
    value_error: "Valor inválido.",
  };
  return map[type] ?? msg;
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
