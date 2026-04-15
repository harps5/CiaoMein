import Link from "next/link";
import { BUSINESS, formattedAddress, summarizedHours } from "@/lib/utils";

export function Footer() {
  const hours = summarizedHours();
  return (
    <footer className="mt-24 border-t border-charcoal/10 bg-charcoal text-cream">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">
            Ciao <span className="text-brand">Mein</span>
          </p>
          <p className="mt-3 max-w-sm text-sm text-cream/70">
            Family-run Chinese and Cantonese take-out in West Lethbridge. Made
            to order. No MSG. Fresh every time.
          </p>
          <a
            href={BUSINESS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cream no-underline hover:text-brand"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M13 22v-8h3l1-4h-4V7c0-1.2.3-2 2-2h2V1.5C16.7 1.4 15.5 1.3 14.3 1.3 11.5 1.3 9.5 3 9.5 6.2V10H6v4h3.5v8H13z" />
            </svg>
            Follow on Facebook
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Visit
          </h4>
          <address className="mt-3 not-italic text-sm text-cream/80">
            {BUSINESS.address.street}
            <br />
            {BUSINESS.address.city}, {BUSINESS.address.region}{" "}
            {BUSINESS.address.postal}
          </address>
          <a
            href={BUSINESS.phoneHref}
            className="mt-3 block text-sm text-cream no-underline hover:text-brand"
          >
            {BUSINESS.phone}
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-brand">
            Hours
          </h4>
          <ul className="mt-3 space-y-1 text-sm text-cream/80">
            {hours.map((h) => (
              <li key={h.label}>
                <span className="font-medium text-cream">{h.label}</span>
                <br />
                {h.range}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-wide flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/60 md:flex-row">
          <p>
            © {new Date().getFullYear()} Ciao Mein. {formattedAddress()}.
          </p>
          <nav className="flex gap-5">
            <Link href="/menu" className="text-cream/80 no-underline hover:text-brand">
              Menu
            </Link>
            <Link href="/about" className="text-cream/80 no-underline hover:text-brand">
              About
            </Link>
            <Link href="/catering" className="text-cream/80 no-underline hover:text-brand">
              Catering
            </Link>
            <Link href="/contact" className="text-cream/80 no-underline hover:text-brand">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
