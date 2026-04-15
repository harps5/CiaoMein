import type { Metadata } from "next";
import Link from "next/link";
import { menu, itemsByCategory } from "@/lib/menu";
import { BUSINESS, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Menu & Online Ordering",
  description:
    "Order fresh Cantonese take-out online. Browse appetizers, soups, chicken, beef, seafood, noodles, rice and combos from Ciao Mein in West Lethbridge.",
  alternates: { canonical: "/menu" },
};

export default function MenuPage() {
  const sortedCategories = [...menu.categories].sort(
    (a, b) => a.order - b.order,
  );

  return (
    <>
      <section className="container-wide pb-10 pt-14 md:pt-20">
        <span className="eyebrow">Menu & Ordering</span>
        <h1 className="mt-3 max-w-2xl">Order online for pickup or delivery.</h1>
        <p className="mt-4 max-w-2xl text-lg text-charcoal/75">
          Everything on our menu is made to order — no batch cooking, no MSG.
          Free delivery in Lethbridge on orders over $70.
        </p>
      </section>

      {/* Square Online ordering embed */}
      <section className="container-wide">
        <div className="card overflow-hidden">
          <div
            id="square-online-ordering"
            className="min-h-[120px]"
            aria-label="Square Online ordering widget"
          >
            {/*
              SQUARE ONLINE INTEGRATION POINT
              ================================
              Replace the contents of this <div> with the embed snippet generated
              from your Square Online dashboard. See SQUARE_SETUP.md in the
              project root for step-by-step instructions.
            */}
            <div className="flex flex-col items-center gap-4 border-b border-charcoal/10 bg-sand px-6 py-10 text-center">
              <span className="eyebrow">Online ordering setup in progress</span>
              <h2 className="max-w-xl text-2xl sm:text-3xl">
                Ready to order? Give us a call and we'll get your food going.
              </h2>
              <p className="max-w-xl text-charcoal/70">
                Our Square Online ordering is coming soon. In the meantime,
                browse our full menu below and call to place your order.
              </p>
              <a href={BUSINESS.phoneHref} className="btn-primary">
                Call to order — {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Category quick-nav */}
      <section className="container-wide sticky top-16 z-20 bg-cream/90 py-4 backdrop-blur md:top-20">
        <nav aria-label="Menu categories">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto">
            {sortedCategories.map((cat) => (
              <li key={cat.id}>
                <a
                  href={`#${cat.id}`}
                  className="inline-flex whitespace-nowrap rounded-full border border-charcoal/15 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal no-underline hover:border-brand hover:text-brand"
                >
                  {cat.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section className="container-wide space-y-16 py-12">
        {sortedCategories.map((cat) => {
          const items = itemsByCategory(cat.id);
          if (items.length === 0) return null;
          return (
            <div key={cat.id} id={cat.id} className="scroll-mt-40">
              <div className="flex items-end justify-between gap-4 border-b border-charcoal/10 pb-4">
                <h2 className="text-charcoal">{cat.name}</h2>
                <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                  {items.length}{" "}
                  {items.length === 1 ? "dish" : "dishes"}
                </span>
              </div>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="card flex items-start justify-between gap-4 p-5"
                  >
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold text-charcoal">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-sm text-charcoal/70">
                        {item.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.tags.includes("popular") && (
                          <Badge variant="brand">Popular</Badge>
                        )}
                        {item.tags.includes("spicy") && (
                          <Badge variant="spicy">Spicy</Badge>
                        )}
                        {item.tags.includes("gf-available") && (
                          <Badge>GF Available</Badge>
                        )}
                      </div>
                    </div>
                    <p className="whitespace-nowrap font-display text-xl text-brand">
                      {formatPrice(item.price)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
        {/* PRICES: Verify with owner */}
      </section>

      <section className="container-wide pb-20">
        <div className="card flex flex-col items-center gap-4 p-8 text-center sm:p-12">
          <h2>Can't decide? We'll help.</h2>
          <p className="max-w-xl text-charcoal/70">
            Give us a call — we're happy to recommend something, adjust for
            dietary needs, or plan a larger order for your group.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <a href={BUSINESS.phoneHref} className="btn-primary">
              Call {BUSINESS.phone}
            </a>
            <Link href="/catering" className="btn-secondary">
              Catering inquiries
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
