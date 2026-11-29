"use server";

import {
  MESSAGE_MAX,
  PHASES,
  SUBJECTS,
  type ContactField,
  type ContactState,
  type ContactValues,
} from "@/lib/contact/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

function text(formData: FormData, key: string, max = 200): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/** Referência legível para o recibo, ex.: OB-20261129-4F7K. */
function makeReference(): string {
  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const rand = crypto.randomUUID().replace(/-/g, "").slice(0, 4).toUpperCase();
  return `OB-${ymd}-${rand}`;
}

/**
 * Entrega o pedido. A API do MVP 1 ainda não tem endpoint de contacto, por
 * isso o destino vem de CONTACT_WEBHOOK_URL (variável só do servidor).
 * Sem destino: em desenvolvimento regista na consola; em produção falha,
 * para nunca dizer ao visitante que a mensagem foi enviada quando não foi.
 */
async function deliver(payload: Record<string, unknown>): Promise<boolean> {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contacto] CONTACT_WEBHOOK_URL não definido; pedido recebido:", payload);
      return true;
    }
    console.error("[contacto] CONTACT_WEBHOOK_URL não definido; pedido não entregue.");
    return false;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    return res.ok;
  } catch (err) {
    console.error("[contacto] Falha ao entregar o pedido:", err);
    return false;
  }
}

export async function sendContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Campo-armadilha: pessoas não o vêem nem o preenchem; robôs sim.
  if (text(formData, "website")) {
    return { status: "success", reference: makeReference(), name: "", email: "" };
  }

  const values: ContactValues = {
    name: text(formData, "name", 120),
    company: text(formData, "company", 120),
    email: text(formData, "email", 160),
    phone: text(formData, "phone", 30),
    subject: text(formData, "subject", 30),
    projectName: text(formData, "projectName", 160),
    province: text(formData, "province", 80),
    phase: text(formData, "phase", 30),
    teamSize: text(formData, "teamSize", 6),
    message: text(formData, "message", MESSAGE_MAX),
    consent: formData.get("consent") === "on" ? "on" : "",
  };

  const errors: Partial<Record<ContactField, string>> = {};
  if (values.name!.length < 3) errors.name = "Indique o seu nome completo.";
  if (!EMAIL_RE.test(values.email!)) errors.email = "Indique um email válido, por exemplo nome@empresa.ao.";
  if (values.phone && !PHONE_RE.test(values.phone)) errors.phone = "Indique um número de telefone válido.";
  if (!SUBJECTS.some((s) => s.value === values.subject)) errors.subject = "Escolha o assunto do pedido.";
  if (values.phase && !PHASES.some((p) => p.value === values.phase)) errors.phase = "Escolha uma fase da lista.";
  if (values.teamSize && !/^\d{1,4}$/.test(values.teamSize)) errors.teamSize = "Indique um número inteiro.";
  if (values.message!.length < 10) errors.message = "Escreva a sua mensagem (pelo menos 10 caracteres).";
  if (!values.consent) errors.consent = "É necessário autorizar o tratamento dos dados para respondermos.";

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Há campos por corrigir. Reveja as indicações a vermelho.",
      errors,
      values,
    };
  }

  const reference = makeReference();
  const delivered = await deliver({ reference, receivedAt: new Date().toISOString(), ...values });

  if (!delivered) {
    return {
      status: "error",
      message:
        "Não foi possível enviar o pedido neste momento. Tente de novo dentro de alguns minutos ou escreva directamente para o nosso email.",
      errors: {},
      values,
    };
  }

  return { status: "success", reference, name: values.name!, email: values.email! };
}
