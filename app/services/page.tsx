import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ServiceCard } from "@/components/common/service-card";
import { Reveal } from "@/components/common/reveal";
import { Process } from "@/components/sections/process";
import { CTA } from "@/components/sections/cta";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Security, Information Technology and Power solutions — from security cameras, bio-metric access control and networking to VOIP and UPS — delivered by Tech Mind Group.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title={
          <>
            Complete solutions across{" "}
            <span className="text-gradient">Security, IT and Power</span>
          </>
        }
        description="Seven services delivered as full, supported solutions — scoped to your needs, deployed cleanly and maintained for the long run."
      />

      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.08}>
                <ServiceCard service={service} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Process />
      <CTA />
    </>
  );
}
