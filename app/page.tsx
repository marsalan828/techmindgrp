import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { Stats } from "@/components/sections/stats";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Advantages } from "@/components/sections/advantages";
import { Process } from "@/components/sections/process";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <ServicesGrid />
      <Advantages />
      <Process />
      <CTA />
    </>
  );
}
