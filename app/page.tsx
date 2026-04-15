import { Hero } from "@/components/sections/Hero";
import { ValueProps } from "@/components/sections/ValueProps";
import { PopularDishes } from "@/components/sections/PopularDishes";
import { Testimonials } from "@/components/sections/Testimonials";
import { HoursLocation } from "@/components/sections/HoursLocation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <PopularDishes />
      <Testimonials />
      <HoursLocation />
    </>
  );
}
