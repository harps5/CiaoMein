import Link from "next/link";
import { BUSINESS } from "@/lib/utils";

export function MobileOrderBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-charcoal/10 bg-cream/95 backdrop-blur md:hidden"
      role="region"
      aria-label="Order Ciao Mein"
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <Link href="/menu" className="btn-primary flex-1">
          Order Online
        </Link>
        <a
          href={BUSINESS.phoneHref}
          aria-label={`Call Ciao Mein at ${BUSINESS.phone}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-charcoal/15 bg-white text-charcoal"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.8 12.8 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.8 12.8 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
