"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoHorizontal } from "./logo";
import { Close, Menu } from "./icons";
import { bookingHref, nav } from "@/config/site";

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

export function Header() {
  const pathname = norm(usePathname() ?? "/");
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const bookCls = "min-h-11 items-center justify-center rounded-full bg-navy px-5 text-[0.9rem] font-medium text-on-navy transition-colors hover:bg-navy-2";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur supports-[backdrop-filter]:bg-ivory/85">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Clear space around the logo: at least half the symbol height (the header's own padding). */}
        <Link href="/" className="shrink-0 py-2" aria-label="Reva Gracia, home" onClick={() => setOpen(false)}>
          <LogoHorizontal />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className="relative inline-flex min-h-11 items-center px-3 text-[0.95rem] text-ink transition-colors hover:text-navy aria-[current=page]:font-medium aria-[current=page]:text-navy aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:bottom-1.5 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-gold"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href={bookingHref} className={`${bookCls} hidden md:inline-flex`} data-track="cta-header">Book a Conversation</Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-navy xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!open} className="border-t border-line bg-ivory xl:hidden">
        <ul className="mx-auto grid max-w-6xl px-5 py-3 sm:px-8">
          {nav.map((n) => (
            <li key={n.href} className="border-b border-line/70 last:border-0">
              <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} onClick={() => setOpen(false)} className="flex min-h-12 items-center font-serif text-xl text-navy aria-[current=page]:text-teal">
                {n.label}
              </Link>
            </li>
          ))}
          <li className="pb-3 pt-4">
            <Link href={bookingHref} onClick={() => setOpen(false)} className={`${bookCls} flex w-full`} data-track="cta-menu">Book a Conversation</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
