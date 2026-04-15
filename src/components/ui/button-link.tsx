import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-[linear-gradient(135deg,#7dd3fc_0%,#93c5fd_42%,#c4b5fd_100%)] text-slate-950 shadow-[0_16px_34px_rgba(165,180,252,0.26)] hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(165,180,252,0.3)]",
  secondary:
    "border border-slate-200 bg-white/90 text-slate-900 shadow-[0_8px_24px_rgba(148,163,184,0.08)] hover:-translate-y-0.5 hover:border-indigo-100 hover:bg-indigo-50/50",
  ghost:
    "border border-slate-200 bg-slate-50 text-slate-900 hover:-translate-y-0.5 hover:border-slate-300",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3.5 text-[15px] font-semibold tracking-tight transition duration-300 ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
