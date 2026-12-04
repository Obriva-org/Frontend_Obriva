"use client";

import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { sendContact } from "@/app/(public)/contact/actions";
import {
  MESSAGE_MAX,
  PHASES,
  SUBJECTS,
  type ContactField,
  type ContactState,
} from "@/lib/contact/types";
import { cn } from "@/lib/utils/cn";

/*
 * Formulário de contacto desenhado como uma ficha em papel: secções numeradas
 * na margem, campos sublinhados, caixas de marcar quadradas e mensagem em
 * papel pautado. Depois do envio mostra um recibo com número de referência.
 */

const initialState: ContactState = { status: "idle" };

export function ContactForm() {
  // Mudar a key volta a montar o formulário vazio ("Enviar outro pedido").
  const [formKey, setFormKey] = useState(0);
  return <ContactFormInner key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}

function ContactFormInner({ onReset }: { onReset: () => void }) {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const [messageLength, setMessageLength] = useState(0);
  const alertRef = useRef<HTMLDivElement>(null);

  // Depois de um envio com erros, leva o foco (e o ecrã) até ao resumo.
  useEffect(() => {
    if (state.status === "error") alertRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return <Receipt reference={state.reference} name={state.name} email={state.email} onReset={onReset} />;
  }

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : {};
  const errorList = Object.entries(errors) as [ContactField, string][];

  return (
    <form
      action={formAction}
      noValidate
      className="border border-border-strong bg-surface shadow-[6px_6px_0_0_rgba(11,25,44,0.08)]"
    >
      {/* Cabeçalho da ficha */}
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-brand-navy px-5 py-4 sm:px-8">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">
            Obriva · Gestão de obras
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy">Ficha de contacto</h2>
        </div>
        <p className="text-sm text-text-secondary">
          <span className="text-danger">*</span> campos obrigatórios
        </p>
      </div>

      {state.status === "error" && (
        <div ref={alertRef} tabIndex={-1} role="alert" className="scroll-mt-24 border-b border-danger/40 bg-danger-background px-5 py-4 outline-none sm:px-8">
          <p className="font-semibold text-red-800">{state.message}</p>
          {errorList.length > 0 && (
            <ul className="mt-2 list-inside list-disc text-sm text-red-800">
              {errorList.map(([field, msg]) => (
                <li key={field}>
                  <a href={`#campo-${field}`} className="underline underline-offset-2">
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Campo-armadilha contra robôs: escondido de pessoas e de leitores de ecrã */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <FormSection number="1" title="Identificação">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <TextField name="name" label="Nome completo" required autoComplete="name" defaultValue={values.name} error={errors.name} />
          <TextField name="company" label="Empresa ou entidade" autoComplete="organization" defaultValue={values.company} error={errors.company} />
          <TextField name="email" type="email" label="Email" required autoComplete="email" inputMode="email" defaultValue={values.email} error={errors.email} hint="Respondemos para este endereço." />
          <TextField name="phone" type="tel" label="Telefone" autoComplete="tel" inputMode="tel" placeholder="+244 9__ ___ ___" defaultValue={values.phone} error={errors.phone} />
        </div>
      </FormSection>

      <FormSection number="2" title="Assunto" required>
        <fieldset aria-describedby={errors.subject ? "erro-subject" : undefined}>
          <legend className="sr-only">Assunto do pedido</legend>
          <div id="campo-subject" className="grid border-t border-l border-border sm:grid-cols-2">
            {SUBJECTS.map((s) => (
              <label
                key={s.value}
                className="flex cursor-pointer items-center gap-3 border-r border-b border-border px-4 py-3.5 text-base text-text-primary hover:bg-sheet-header/60 has-checked:bg-sheet-header"
              >
                <input
                  type="radio"
                  name="subject"
                  value={s.value}
                  defaultChecked={values.subject === s.value}
                  required
                  className="peer sr-only"
                />
                <TickBox />
                {s.label}
              </label>
            ))}
          </div>
          <FieldError id="erro-subject" error={errors.subject} />
        </fieldset>
      </FormSection>

      <FormSection number="3" title="A obra" note="Opcional — preencha se o pedido for sobre uma obra concreta.">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <TextField name="projectName" label="Nome da obra" defaultValue={values.projectName} error={errors.projectName} />
          <TextField name="province" label="Província e município" placeholder="Ex.: Luanda, Talatona" defaultValue={values.province} error={errors.province} />
          <SelectField name="phase" label="Fase da obra" defaultValue={values.phase} error={errors.phase} />
          <TextField name="teamSize" label="Pessoas na equipa" inputMode="numeric" placeholder="Número aproximado" defaultValue={values.teamSize} error={errors.teamSize} />
        </div>
      </FormSection>

      <FormSection number="4" title="Mensagem" required>
        <div>
          <label htmlFor="campo-message" className="sr-only">
            Mensagem
          </label>
          <textarea
            id="campo-message"
            name="message"
            rows={6}
            maxLength={MESSAGE_MAX}
            required
            defaultValue={values.message}
            onChange={(e) => setMessageLength(e.target.value.length)}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "erro-message dica-message" : "dica-message"}
            placeholder="Descreva o que pretende…"
            className={cn(
              "block w-full resize-y border-0 border-b-2 bg-transparent px-1 text-base leading-8 text-text-primary outline-none placeholder:text-text-secondary/60 focus:border-brand-navy",
              "bg-[linear-gradient(transparent_calc(2rem-1px),var(--color-border)_calc(2rem-1px))] bg-size-[100%_2rem] bg-local",
              errors.message ? "border-danger" : "border-border-strong",
            )}
          />
          <div className="mt-1.5 flex justify-between gap-4 text-sm text-text-secondary">
            <FieldError id="erro-message" error={errors.message} inline />
            <span id="dica-message" className="ml-auto tabular-nums">
              {messageLength} / {MESSAGE_MAX}
            </span>
          </div>
        </div>
      </FormSection>

      {/* Consentimento e envio */}
      <div className="border-t-2 border-brand-navy px-5 py-6 sm:px-8">
        <label id="campo-consent" className="flex cursor-pointer items-start gap-3 text-base text-text-primary">
          <input
            type="checkbox"
            name="consent"
            defaultChecked={values.consent === "on"}
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "erro-consent" : undefined}
            className="peer sr-only"
          />
          <TickBox className="mt-0.5" />
          <span>
            Autorizo o tratamento destes dados apenas para responder ao meu pedido.
            <span className="text-danger"> *</span>
          </span>
        </label>
        <FieldError id="erro-consent" error={errors.consent} />

        <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-text-secondary">Os dados não são partilhados com terceiros.</p>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex h-12 items-center justify-center rounded-sm bg-brand-navy px-8 text-base font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
          >
            {pending ? "A enviar…" : "Enviar pedido"}
          </button>
        </div>
      </div>
    </form>
  );
}

/* ------------------------------------------------------------------ */

function FormSection({
  number,
  title,
  note,
  required,
  children,
}: {
  number: string;
  title: string;
  note?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-border px-5 py-7 first-of-type:border-t-0 sm:grid sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-x-4 sm:px-8">
      {/* Na margem a partir de 640px; no telemóvel vai ao lado do título */}
      <span aria-hidden className="hidden font-serif text-3xl leading-none font-semibold text-brand-gold-hover tabular-nums sm:block">
        {number}
      </span>
      <div>
        <h3 className="flex items-baseline gap-2.5 text-sm font-semibold uppercase tracking-[0.14em] text-brand-navy sm:block">
          <span aria-hidden className="font-serif text-2xl leading-none font-semibold tracking-normal text-brand-gold-hover tabular-nums sm:hidden">
            {number}
          </span>
          {title}
          {required && <span className="text-danger"> *</span>}
        </h3>
        {note && <p className="mt-1 text-sm text-text-secondary">{note}</p>}
        <div className="mt-5">{children}</div>
      </div>
    </section>
  );
}

const lineInput =
  "block w-full border-0 border-b-2 bg-transparent px-1 py-2 text-base text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-brand-navy focus:bg-paper";

function TextField({
  name,
  label,
  type = "text",
  required,
  hint,
  error,
  ...rest
}: {
  name: ContactField;
  label: string;
  type?: string;
  required?: boolean;
  hint?: string;
  error?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "type" | "required">) {
  const id = `campo-${name}`;
  const describedBy = [error && `erro-${name}`, hint && `dica-${name}`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-text-secondary">
        {label}
        {required && <span className="text-danger"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(lineInput, "mt-1", error ? "border-danger" : "border-border-strong")}
        {...rest}
      />
      {hint && !error && (
        <p id={`dica-${name}`} className="mt-1.5 text-sm text-text-secondary">
          {hint}
        </p>
      )}
      <FieldError id={`erro-${name}`} error={error} />
    </div>
  );
}

function SelectField({
  name,
  label,
  defaultValue,
  error,
}: {
  name: ContactField;
  label: string;
  defaultValue?: string;
  error?: string;
}) {
  const id = `campo-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-text-secondary">
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue ?? ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `erro-${name}` : undefined}
        className={cn(lineInput, "mt-1 cursor-pointer", error ? "border-danger" : "border-border-strong")}
      >
        <option value="">— Escolha —</option>
        {PHASES.map((p) => (
          <option key={p.value} value={p.value}>
            {p.label}
          </option>
        ))}
      </select>
      <FieldError id={`erro-${name}`} error={error} />
    </div>
  );
}

/** Caixa de marcar quadrada, controlada pelo input irmão (peer). */
function TickBox({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex h-5 w-5 shrink-0 items-center justify-center border-2 border-brand-navy bg-surface text-white",
        "peer-checked:bg-brand-navy peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-gold",
        "[&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100",
        className,
      )}
    >
      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M2 6.5 5 9l5-6" />
      </svg>
    </span>
  );
}

function FieldError({ id, error, inline }: { id: string; error?: string; inline?: boolean }) {
  if (!error) return null;
  return (
    <p id={id} className={cn("text-sm font-medium text-red-700", !inline && "mt-1.5")}>
      {error}
    </p>
  );
}

/** Recibo mostrado depois do envio, como o talão de um pedido entregue. */
function Receipt({
  reference,
  name,
  email,
  onReset,
}: {
  reference: string;
  name: string;
  email: string;
  onReset: () => void;
}) {
  const headingId = useId();
  const ref = useRef<HTMLDivElement>(null);

  // Ao aparecer, o recibo recebe o foco para ficar à vista e ser anunciado.
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      aria-labelledby={headingId}
      className="scroll-mt-24 outline-none border border-border-strong bg-surface shadow-[6px_6px_0_0_rgba(11,25,44,0.08)]"
    >
      <div className="border-b-2 border-brand-navy px-5 py-4 sm:px-8">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">
          Obriva · Comprovativo de envio
        </p>
        <h2 id={headingId} className="mt-1 font-serif text-2xl font-semibold text-brand-navy">
          Pedido recebido
        </h2>
      </div>
      <div className="px-5 py-8 sm:px-8">
        <dl className="border-2 border-dashed border-border-strong">
          <div className="border-b border-dashed border-border-strong px-5 py-4">
            <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">
              N.º de referência
            </dt>
            <dd className="mt-1 font-serif text-3xl font-semibold tracking-wide text-brand-navy tabular-nums">
              {reference}
            </dd>
          </div>
          {name && (
            <div className="grid sm:grid-cols-2">
              <div className="border-b border-dashed border-border-strong px-5 py-3 sm:border-r sm:border-b-0">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">Nome</dt>
                <dd className="mt-0.5 text-base text-text-primary">{name}</dd>
              </div>
              <div className="px-5 py-3">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">
                  Resposta para
                </dt>
                <dd className="mt-0.5 break-all text-base text-text-primary">{email}</dd>
              </div>
            </div>
          )}
        </dl>
        <p className="mt-6 text-base leading-relaxed text-text-secondary">
          Obrigado pelo contacto. Guarde o número de referência: se precisar de nos
          escrever sobre este pedido, indique-o na mensagem.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex h-11 items-center justify-center rounded-sm border border-brand-navy px-5 text-base font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
        >
          Enviar outro pedido
        </button>
      </div>
    </div>
  );
}
