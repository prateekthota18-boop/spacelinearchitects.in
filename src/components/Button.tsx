import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "beige" | "inverse" | "inverse-outline";
type ButtonSize = "md" | "lg" | "sm";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--brand-charcoal)] text-[var(--brand-white)] border border-[var(--brand-charcoal)] hover:bg-[rgba(43,43,41,0.88)]",
  outline:
    "bg-transparent text-[var(--brand-charcoal)] border border-[var(--brand-charcoal)] hover:bg-[var(--brand-charcoal)] hover:text-[var(--brand-white)]",
  beige:
    "bg-[var(--brand-beige)] text-[var(--brand-charcoal)] border border-[rgba(43,43,41,0.28)] hover:bg-[var(--brand-tan)] hover:border-[var(--brand-charcoal)]",
  inverse:
    "bg-[var(--brand-tan)] text-[var(--brand-charcoal)] border border-[var(--brand-tan)] hover:bg-[var(--brand-white)] hover:border-[var(--brand-white)]",
  "inverse-outline":
    "bg-transparent text-[var(--brand-white)] border border-[rgba(233,222,213,0.65)] hover:bg-[var(--brand-white)] hover:text-[var(--brand-charcoal)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-[11px]",
  md: "px-7 py-3.5 text-xs",
  lg: "px-8 py-4 text-xs",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2.5 font-bold uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap select-none disabled:opacity-55 disabled:cursor-not-allowed";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  onClick,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} prefetch={false} className={classes} onClick={onClick} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    />
  );
}
