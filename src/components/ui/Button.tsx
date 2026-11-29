import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant =
  | "primary" // azul-marinho, ação principal em fundos claros
  | "gold" // dourado, ação principal em fundos escuros
  | "secondary" // azul-marinho (alias de primary)
  | "outline" // contorno, fundos claros
  | "outline-light" // contorno, fundos escuros
  | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-navy text-white hover:bg-brand-navy-light",
  gold: "bg-brand-gold text-brand-navy hover:bg-brand-gold-light",
  secondary: "bg-brand-navy text-white hover:bg-brand-navy-light",
  outline:
    "border border-brand-navy bg-surface text-brand-navy hover:bg-brand-navy hover:text-white",
  "outline-light":
    "border border-white/40 text-white hover:border-white hover:bg-white/10",
  ghost: "text-text-primary hover:bg-black/5",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-base",
  lg: "h-12 px-7 text-base",
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: StyleProps = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = StyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button({ variant, size, className, ...props }: ButtonProps) {
  return (
    <button
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}

type ButtonLinkProps = StyleProps & {
  href: string;
  children: ReactNode;
  target?: string;
  rel?: string;
};

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={buttonStyles({ variant, size, className })}
      {...rest}
    >
      {children}
    </Link>
  );
}