/**
 * URL base da API (secção 8 do documento de alinhamento).
 *
 * Tem de ser lida com `process.env.NEXT_PUBLIC_API_URL` escrito por extenso:
 * o Next.js só substitui o valor no bundle do browser quando o nome é literal.
 */
const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL;

export function getApiUrl(): string {
  if (!RAW_API_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_URL não está definido. Crie .env.local com, por exemplo, " +
        "NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1 e reinicie o next dev.",
    );
  }
  return RAW_API_URL.replace(/\/+$/, "");
}

/** Tempo máximo de um pedido, em milissegundos. */
export const REQUEST_TIMEOUT_MS = 15_000;
