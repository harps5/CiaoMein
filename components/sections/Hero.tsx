import Link from "next/link";
import { Placeholder } from "@/components/ui/Placeholder";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-wide grid items-center gap-10 pb-16 pt-12 md:grid-cols-12 md:gap-12 md:pb-24 md:pt-20">
        <div className="md:col-span-7">
          <span className="eyebrow">Family-run · West Lethbridge</span>
          <h1 className="mt-4 font-display">
            Fresh Cantonese food,
            <br />
            <span className="text-brand">made to order.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-charcoal/75">
            No MSG. No batch cooking. Family recipes cooked fresh — now
            available to order online for pickup or delivery.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/menu" className="btn-primary">
              Order Online
            </Link>
            <Link href="/menu" className="btn-secondary">
              View Menu
            </Link>
          </div>
          <p className="mt-6 text-sm text-charcoal/60">
            Open Wed–Sun · 4:00 PM – 8:00 PM · Free delivery in Lethbridge on
            orders over $70.
          </p>
        </div>

        <div className="relative md:col-span-5">
          <Placeholder
            label="Signature ginger beef close-up"
            aspect="portrait"
            className="shadow-xl"
          />
          <div className="absolute -bottom-6 -left-6 hidden w-48 rotate-[-3deg] md:block">
            <Placeholder label="Wok fire action shot" aspect="square" />
          </div>
        </div>
      </div>
    </section>
  );
}
