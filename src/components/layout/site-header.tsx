"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems, site } from "@/lib/site-data";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/84 shadow-[0_14px_34px_rgba(148,163,184,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#bae6fd_0%,#bfdbfe_52%,#ddd6fe_100%)] text-base font-extrabold text-slate-950 shadow-[0_12px_28px_rgba(191,219,254,0.38)]">
            AI
          </span>
          <div>
            <p className="text-lg font-bold tracking-tight text-slate-900">{site.name}</p>
            <p className="text-sm text-slate-500">AI时代的编程第一站</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200/80 bg-white/88 p-2 shadow-[0_10px_26px_rgba(148,163,184,0.08)] md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-[15px] font-semibold transition ${
                pathname === item.href
                  ? "bg-slate-950 text-white shadow-[0_10px_22px_rgba(15,23,42,0.18)]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="/bootcamp">加入训练营</ButtonLink>
        </div>
      </div>
    </header>
  );
}
