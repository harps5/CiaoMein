import type { Metadata } from "next";
import { CateringForm } from "@/components/forms/CateringForm";
import { Placeholder } from "@/components/ui/Placeholder";

export const metadata: Metadata = {
  title: "Catering",
  description:
    "Ciao Mein caters Chinese and Cantonese food for small gatherings and large events in Lethbridge and area. Request a quote online.",
  alternates: { canonical: "/catering" },
};

const PACKAGES = [
  {
    name: "Family Gathering",
    serves: "Serves 8–12",
    description:
      "A mix of our most-loved dishes — ideal for birthdays, casual gatherings and family dinners.",
    highlights: [
      "Spring rolls & dry garlic ribs",
      "Ginger beef + two mains",
      "House special fried rice",
    ],
  },
  {
    name: "Office Lunch",
    serves: "Serves 15–25",
    description:
      "Weekday lunch catering made simple. Ready for pickup or we'll deliver in Lethbridge.",
    highlights: [
      "Choice of three mains",
      "Chow mein or fried rice",
      "Individual portions optional",
    ],
  },
  {
    name: "Large Event",
    serves: "Serves 30+",
    description:
      "Weddings, anniversaries and big celebrations. Let's build a menu together.",
    highlights: [
      "Custom menu planning",
      "Dietary restrictions welcomed",
      "Delivery available",
    ],
  },
];

export default function CateringPage() {
  return (
    <>
      <section className="container-wide grid items-center gap-10 pb-12 pt-14 md:grid-cols-2 md:pt-20">
        <div>
          <span className="eyebrow">Catering</span>
          <h1 className="mt-3">Catering for any occasion.</h1>
          <p className="mt-6 text-lg text-charcoal/75">
            From a quiet family dinner to a full-blown celebration, we cook
            for groups of every size. Same made-to-order kitchen, scaled up
            for your event.
          </p>
          <ul className="mt-6 space-y-2 text-charcoal/80">
            <li className="flex gap-2">
              <span className="text-brand">✦</span>
              Small and large functions welcomed
            </li>
            <li className="flex gap-2">
              <span className="text-brand">✦</span>
              Custom menus built around your group
            </li>
            <li className="flex gap-2">
              <span className="text-brand">✦</span>
              Pickup or delivery in Lethbridge
            </li>
            <li className="flex gap-2">
              <span className="text-brand">✦</span>
              Dietary restrictions handled with care
            </li>
          </ul>
        </div>
        <Placeholder label="Catering spread on a long table" aspect="portrait" />
      </section>

      <section className="bg-sand">
        <div className="container-wide py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">Starting points</span>
            <h2 className="mt-3">Suggested packages.</h2>
            <p className="mt-4 text-charcoal/70">
              These are starting points — every order is customized. Tell us
              what you need and we'll shape the menu around it.
            </p>
          </div>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((p) => (
              <li key={p.name} className="card flex h-full flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">
                  {p.serves}
                </span>
                <h3 className="mt-2 text-2xl">{p.name}</h3>
                <p className="mt-3 text-charcoal/70">{p.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-charcoal/75">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="text-brand">•</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-charcoal/50">
            {/* REVIEW: Owner to confirm actual package contents and pricing */}
            Packages and pricing are starting points — final quote depends on
            headcount, menu, and date.
          </p>
        </div>
      </section>

      <section className="container-wide py-20" id="inquire">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <span className="eyebrow">Tell us about your event</span>
            <h2 className="mt-3">Request a quote.</h2>
            <p className="mt-4 text-charcoal/70">
              Share a few details and we'll get back to you with availability,
              recommendations, and a custom quote.
            </p>
            <p className="mt-6 text-sm text-charcoal/60">
              Prefer to talk it through? Call us any time during open hours.
            </p>
          </div>
          <CateringForm />
        </div>
      </section>
    </>
  );
}
