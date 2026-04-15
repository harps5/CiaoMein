import type { Metadata } from "next";
import Link from "next/link";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Ciao Mein is a family-run Chinese and Cantonese kitchen in West Lethbridge. Every dish is cooked to order. No batch cooking, no MSG, fresh ingredients.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="container-wide grid items-center gap-10 pb-12 pt-14 md:grid-cols-2 md:pt-20">
        <div>
          <span className="eyebrow">Our story</span>
          <h1 className="mt-3">A family kitchen — not a chain.</h1>
          <p className="mt-6 text-lg text-charcoal/75">
            Ciao Mein is a family-run Cantonese kitchen in West Lethbridge.
            We've been cooking the dishes we grew up with — the ones we're
            proud to serve to our own family — for the Lethbridge community.
          </p>
          <p className="mt-4 text-charcoal/75">
            Every plate is cooked from scratch at the moment you order it. No
            heat lamps, no batch cooking, no shortcuts. It's how Cantonese
            food is supposed to taste.
          </p>
        </div>
        <Placeholder label="Family in the kitchen" aspect="portrait" />
      </section>

      <section className="bg-sand">
        <div className="container-wide grid gap-10 py-20 md:grid-cols-2">
          <Placeholder label="Spotless kitchen prep line" aspect="video" />
          <div>
            <span className="eyebrow">Our kitchen</span>
            <h2 className="mt-3">Clean, careful, and made to order.</h2>
            <p className="mt-6 text-charcoal/75">
              Customers tell us all the time how clean our kitchen is — and
              we take that seriously. It's where the food for our own family
              is made, so it has to be spotless.
            </p>
            <p className="mt-4 text-charcoal/75">
              We use fresh ingredients, skip the MSG, and happily accommodate
              dietary restrictions. If there's something you can't eat, tell
              us — we'll work with you.
            </p>
            <ul className="mt-6 grid gap-2 text-charcoal/80">
              <li className="flex gap-2">
                <span className="text-brand">✦</span>
                No MSG added to any dish
              </li>
              <li className="flex gap-2">
                <span className="text-brand">✦</span>
                Every order cooked from scratch
              </li>
              <li className="flex gap-2">
                <span className="text-brand">✦</span>
                Gluten-free and vegetarian options
              </li>
              <li className="flex gap-2">
                <span className="text-brand">✦</span>
                Generous portions — come hungry
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container-wide py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Why Ciao Mein</span>
          <h2 className="mt-3">
            We let the freshness and flavor speak for itself.
          </h2>
          <p className="mt-6 text-lg text-charcoal/75">
            {/* REVIEW: Expand with more owner voice if desired */}
            We don't need marketing gimmicks. When you taste a dish that was
            cooked five minutes ago in a ripping-hot wok — the way Cantonese
            food is meant to be served — you'll understand what we're about.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/menu" className="btn-primary">
              See the menu
            </Link>
            <Link href="/catering" className="btn-secondary">
              Catering
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
