import { services } from "@/lib/services";
import { ServiceCard } from "@/components/common/service-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

export function ServicesGrid() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Four disciplines,{" "}
              <span className="text-gradient">one accountable partner</span>
            </>
          }
          description="From securing a single site to powering and connecting an entire enterprise, we deliver each capability as a complete, supported solution."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08}>
              <ServiceCard service={service} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
