import Link from "next/link";
import type { ReactNode } from "react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  tone?: "white" | "beige";
  aside?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  tone = "white",
  aside,
}: PageHeaderProps) {
  const bg =
    tone === "beige"
      ? "bg-[var(--brand-beige)]"
      : "bg-[var(--brand-white)]";

  return (
    <section className={`${bg} border-b border-[var(--rule-hairline)] pt-12 pb-14 md:pt-16 md:pb-20`}>
      <div className="container-arch">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  {i > 0 ? <span aria-hidden="true">/</span> : null}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[var(--brand-charcoal)] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[var(--brand-charcoal)] font-bold">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="eyebrow text-[var(--ink-subtle)]">{eyebrow}</p>
            <h1 className="text-[clamp(2.4rem,4.6vw,4.1rem)] font-light tracking-[-0.025em] leading-[1.06] text-[var(--brand-charcoal)]">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="text-sm sm:text-base leading-[1.7] text-[var(--ink-muted)]">
              {description}
            </p>
            {aside}
          </div>
        </div>
      </div>
    </section>
  );
}
