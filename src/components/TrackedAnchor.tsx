"use client";

import type { ReactNode } from "react";
import { trackContactClick } from "@/lib/tracking";

interface TrackedAnchorProps {
  href: string;
  method: "whatsapp" | "phone";
  className?: string;
  external?: boolean;
  children: ReactNode;
  ariaLabel?: string;
}

export function TrackedAnchor({
  href,
  method,
  className = "",
  external = false,
  children,
  ariaLabel,
}: TrackedAnchorProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => trackContactClick(method)}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
