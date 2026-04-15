import Link from "next/link";
import { Placeholder } from "@/components/ui/Placeholder";
import { Badge } from "@/components/ui/Badge";
import { findItem } from "@/lib/menu";
import { formatPrice } from "@/lib/utils";

const FEATURED_IDS = [
  "beef-ginger",
  "app-salt-pepper-squid",
  "app-pineapple-chicken-balls",
  "soup-wor-wonton",
  "app-dry-garlic-ribs",
  "beef-broccoli",
];

export function PopularDishes() {
  const items = FEATURED_IDS.map(findItem).filter(
    (i): i is NonNullable<typeof i> => Boolean(i),
  );

  return (
    <section className="container-wide py-20">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="eyebrow">House favorites</span>
          <h2 className="mt-3 max-w-lg">
            The dishes our regulars order again and again.
          </h2>
        </div>
        <Link href="/menu" className="btn-secondary">
          See full menu
        </Link>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href="/menu"
              className="group block h-full no-underline"
              aria-label={`Order ${item.name}`}
            >
              <div className="card h-full overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
                <Placeholder
                  label={item.name}
                  aspect="video"
                  className="rounded-none"
                />
                <div className="flex flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl text-charcoal group-hover:text-brand">
                      {item.name}
                    </h3>
                    <p className="mt-1 whitespace-nowrap font-display text-lg text-brand">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="text-sm text-charcoal/70">{item.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.includes("spicy") && (
                      <Badge variant="spicy">Spicy</Badge>
                    )}
                    {item.tags.includes("gf-available") && (
                      <Badge>GF Available</Badge>
                    )}
                    {item.tags.includes("popular") && (
                      <Badge variant="brand">Popular</Badge>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {/* PRICES: Verify with owner */}
    </section>
  );
}
