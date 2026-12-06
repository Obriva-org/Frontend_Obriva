"use client";

import { Eye, EyeOff } from "lucide-react";
import { useLayoutEffect, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

/*
 * Peças dos formulários de autenticação, no mesmo estilo de ficha em papel do
 * formulário de contacto: cabeçalho com régua, campos sublinhados, rótulos em
 * maiúsculas pequenas.
 */

export function AuthSheet({
  eyebrow,
  title,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="border border-border-strong bg-surface shadow-[6px_6px_0_0_rgba(11,25,44,0.08)]">
      <div className="border-b-2 border-brand-navy px-6 py-5 sm:px-8">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-text-secondary">{eyebrow}</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy">{title}</h1>
      </div>
      <div className="px-6 py-7 sm:px-8">{children}</div>
      {footer && <div className="border-t border-border bg-sheet-header/50 px-6 py-4 text-base sm:px-8">{footer}</div>}
    </div>
  );
}

const lineInput =
  "block w-full border-0 border-b-2 bg-transparent px-1 py-2 text-base text-text-primary outline-none transition-colors placeholder:text-text-secondary/60 focus:border-brand-navy focus:bg-paper";

type FieldProps = {
  name: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  optional?: boolean;
  /** Elemento à direita do rótulo (ex.: link "Esqueceu-se?"). */
  aside?: ReactNode;
  /** Texto fixo antes do valor (ex.: "+244"). */
  prefix?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "prefix">;

export function Field({ name, label, error, hint, optional, aside, prefix, className, ...input }: FieldProps) {
  const id = `campo-${name}`;
  const describedBy = [error && `erro-${name}`, hint && `dica-${name}`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-text-secondary">
          {label}
          {optional && <span className="ml-1.5 font-normal normal-case tracking-normal">(opcional)</span>}
        </label>
        {aside}
      </div>
      <div className="relative">
        {prefix && (
          <span aria-hidden className="pointer-events-none absolute top-1/2 left-1 -translate-y-1/2 pt-1 text-base text-text-secondary">
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={name}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(lineInput, "mt-1", prefix && "pl-14", error ? "border-danger" : "border-border-strong")}
          {...input}
        />
      </div>
      {hint && (
        <div id={`dica-${name}`} className="mt-1.5 text-sm text-text-secondary">
          {hint}
        </div>
      )}
      {error && (
        <p id={`erro-${name}`} className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

/** Campo de palavra-passe com botão Mostrar/Ocultar. */
export function PasswordField(props: Omit<FieldProps, "type">) {
  const [visible, setVisible] = useState(false);
  // Ao sair da página (o Next esconde-a com React Activity), volta a ocultar.
  useLayoutEffect(() => () => setVisible(false), []);
  return (
    <div className="relative">
      <Field {...props} type={visible ? "text" : "password"} className="[&_input]:pr-11" />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-controls={`campo-${props.name}`}
        aria-pressed={visible}
        aria-label={visible ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
        title={visible ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
        className="absolute top-6 right-0 flex h-10 w-10 items-center justify-center text-text-secondary transition-colors hover:text-brand-navy"
      >
        {visible ? <EyeOff className="h-5 w-5" aria-hidden /> : <Eye className="h-5 w-5" aria-hidden />}
      </button>
    </div>
  );
}

export function FormNotice({ tone, children }: { tone: "error" | "info"; children: ReactNode }) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "mb-6 border-l-4 px-4 py-3 text-base",
        tone === "error" ? "border-danger bg-danger-background text-red-800" : "border-brand-navy bg-sheet-header text-brand-navy",
      )}
    >
      {children}
    </div>
  );
}

export function SubmitButton({ children, pending }: { children: ReactNode; pending?: boolean }) {
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-12 w-full items-center justify-center rounded-sm bg-brand-navy px-6 text-base font-semibold text-white transition-colors hover:bg-brand-navy-light disabled:opacity-60"
    >
      {children}
    </button>
  );
}
