import testimonials from "@/data/testimonials.json";

type Testimonial = {
  id: string;
  quote: string;
  author: string;
  source: string;
};

export function Testimonials() {
  const items = testimonials as Testimonial[];
  return (
    <section className="bg-charcoal text-cream">
      <div className="container-wide py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Loved in Lethbridge</span>
          <h2 className="mt-3 text-cream">
            Real words from real customers.
          </h2>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <li key={t.id}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-cream/10 bg-cream/[0.03] p-6">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                  className="text-brand"
                >
                  <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V18h6v-6H5.5c0-1.38 1.12-2.5 2.5-2.5V6zm10 0A5.17 5.17 0 0 0 12 11.17V18h6v-6h-2.5c0-1.38 1.12-2.5 2.5-2.5V6z" />
                </svg>
                <blockquote className="mt-5 text-base leading-relaxed text-cream">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 text-sm text-cream/60">
                  <span className="font-semibold text-cream">{t.author}</span>
                  {" · "}
                  {t.source}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
