import Link from "next/link";
import { BUSINESS, formattedAddress, summarizedHours } from "@/lib/utils";

export function HoursLocation() {
  const hours = summarizedHours();
  return (
    <section className="container-wide py-20" id="visit">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <span className="eyebrow">Visit or order</span>
          <h2 className="mt-3">Find us in West Lethbridge.</h2>
          <p className="mt-4 max-w-md text-charcoal/70">
            Cooked to order every time — we recommend ordering online to skip
            the phone line and guarantee your pickup time.
          </p>

          <dl className="mt-8 space-y-5 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand">
                Address
              </dt>
              <dd className="mt-1 text-base text-charcoal">
                {formattedAddress()}
              </dd>
              <a
                href={BUSINESS.mapsLinkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm font-semibold text-brand"
              >
                Get directions →
              </a>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand">
                Phone
              </dt>
              <dd className="mt-1">
                <a
                  href={BUSINESS.phoneHref}
                  className="text-base text-charcoal no-underline hover:text-brand"
                >
                  {BUSINESS.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-brand">
                Hours
              </dt>
              <dd className="mt-1 space-y-0.5">
                {hours.map((h) => (
                  <p key={h.label} className="text-base text-charcoal">
                    <span className="font-semibold">{h.label}:</span>{" "}
                    {h.range}
                  </p>
                ))}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/menu" className="btn-primary">
              Order Now
            </Link>
            <a href={BUSINESS.phoneHref} className="btn-secondary">
              Call {BUSINESS.phone}
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-charcoal/10 shadow-sm">
          <iframe
            title="Map of Ciao Mein at 680 Columbia Blvd W, Lethbridge"
            src={BUSINESS.mapsEmbedSrc}
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[340px] w-full md:h-full"
            style={{ border: 0 }}
          />
        </div>
      </div>
    </section>
  );
}
