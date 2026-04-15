import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import {
  BUSINESS,
  formattedAddress,
  summarizedHours,
} from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Contact Ciao Mein. Call, send a message, or find us at 680 Columbia Blvd W, Lethbridge. Open Wed–Sun, 4:00 PM – 8:00 PM.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const hours = summarizedHours();
  return (
    <>
      <section className="container-wide pb-10 pt-14 md:pt-20">
        <span className="eyebrow">Contact</span>
        <h1 className="mt-3 max-w-2xl">Get in touch.</h1>
        <p className="mt-4 max-w-2xl text-lg text-charcoal/75">
          To place an order, calling is still the fastest option during our
          open hours. For everything else, drop us a message below.
        </p>
      </section>

      <section className="container-wide grid gap-10 pb-16 md:grid-cols-2">
        <div className="space-y-8">
          <div className="card p-6">
            <h3 className="text-xl">Visit the restaurant</h3>
            <p className="mt-3 text-charcoal/75">{formattedAddress()}</p>
            <a
              href={BUSINESS.mapsLinkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-semibold text-brand"
            >
              Get directions →
            </a>
          </div>

          <div className="card p-6">
            <h3 className="text-xl">Call us</h3>
            <a
              href={BUSINESS.phoneHref}
              className="mt-2 inline-block font-display text-3xl text-brand no-underline"
            >
              {BUSINESS.phone}
            </a>
            <p className="mt-2 text-sm text-charcoal/60">
              Call during open hours to place an order or ask a question.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="text-xl">Hours</h3>
            <ul className="mt-3 space-y-1">
              {hours.map((h) => (
                <li key={h.label} className="text-charcoal/80">
                  <span className="font-semibold text-charcoal">{h.label}:</span>{" "}
                  {h.range}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h3 className="text-xl">Follow along</h3>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand"
            >
              Ciao Mein on Facebook →
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-2xl">Send a message</h2>
          <p className="mt-2 text-sm text-charcoal/60">
            For general questions, feedback, or event inquiries.
          </p>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="container-wide pb-20">
        <div className="overflow-hidden rounded-2xl border border-charcoal/10 shadow-sm">
          <iframe
            title="Map of Ciao Mein at 680 Columbia Blvd W, Lethbridge"
            src={BUSINESS.mapsEmbedSrc}
            width="100%"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
            style={{ border: 0 }}
          />
        </div>
      </section>
    </>
  );
}
