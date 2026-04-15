const PROPS = [
  {
    metric: "0g",
    label: "MSG added",
    detail: "Every dish made clean, from scratch.",
  },
  {
    metric: "$70+",
    label: "Free delivery",
    detail: "Free drop-off within Lethbridge.",
  },
  {
    metric: "4.2★",
    label: "Customer rated",
    detail: "Tripadvisor Travelers' Choice.",
  },
];

export function ValueProps() {
  return (
    <section className="border-y border-charcoal/10 bg-sand">
      <div className="container-wide grid gap-8 py-12 sm:grid-cols-3">
        {PROPS.map((p) => (
          <div key={p.label} className="text-center sm:text-left">
            <p className="font-display text-4xl text-brand">{p.metric}</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-charcoal">
              {p.label}
            </p>
            <p className="mt-1 text-sm text-charcoal/65">{p.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
