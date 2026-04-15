"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BUSINESS } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/catering", label: "Catering" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/5 bg-cream/90 backdrop-blur">
      <div className="container-wide flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="font-display text-2xl leading-none text-charcoal no-underline md:text-3xl"
          aria-label={`${BUSINESS.name} home`}
        >
          Ciao <span className="text-brand">Mein</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold uppercase tracking-wider text-charcoal no-underline hover:text-brand"
            >
              {l.label}
            </Link>
          ))}
          <Link href="/menu" className="btn-primary">
            Order Now
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-white md:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-charcoal/50 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-cream shadow-xl transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-display text-2xl text-charcoal">
              Ciao <span className="text-brand">Mein</span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-white"
              aria-label="Close menu"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="6" y1="18" x2="18" y2="6" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-1 px-5 pt-4">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-4 text-lg font-semibold text-charcoal no-underline hover:bg-sand"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto border-t border-charcoal/10 p-5">
            <Link
              href="/menu"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Order Online
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="mt-3 block text-center text-sm font-semibold text-charcoal no-underline"
            >
              Or call {BUSINESS.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
