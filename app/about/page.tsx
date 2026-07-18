import type { Metadata } from "next";
import { Target, Eye, Gauge } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import { Stats } from "@/components/sections/stats";
import { Advantages } from "@/components/sections/advantages";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tech Mind Group is an Islamabad-based company offering innovative solutions in Security, Information Technology and Power, serving clients across Pakistan.",
};

const PILLARS = [
  {
    icon: Eye,
    title: "Our vision",
    body: "To serve clients across all of Pakistan — the trusted partner organizations rely on to secure, connect and power what matters most.",
  },
  {
    icon: Target,
    title: "Our mission",
    body: "To provide innovative solutions in Security, Information Technology and Power, backed by dependable service and genuine support.",
  },
  {
    icon: Gauge,
    title: "Our approach",
    body: "The right equipment, disciplined delivery and lasting support — measured by reliability, value and client trust.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={
          <>
            Selling the right technology,{" "}
            <span className="text-gradient">the right way</span>
          </>
        }
        description="It gives us immense pleasure to introduce Tech Mind Group — offering innovative solutions in Security, Information Technology and Power, with a mission to serve clients across all of Pakistan."
      />

      {/* Story */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <SectionHeading
              eyebrow="Our story"
              title={
                <>
                  A partner built for{" "}
                  <span className="text-gradient">real infrastructure</span>
                </>
              }
            />
            <Reveal className="flex flex-col gap-4 text-pretty text-muted">
              <p>
                Based in Blue Area, Islamabad, Tech Mind Group brings together
                three focus areas that most organizations otherwise have to
                source from separate vendors: Security, Information Technology
                and Power.
              </p>
              <p>
                Across seven services — security cameras and security equipment,
                bio-metric and access control, UPS (APC), general supply, IT and
                network equipment, LAN/WAN network services, and IP/VOIP
                solutions — we take that complexity off your plate, assessing
                your needs, supplying the right equipment and standing behind it
                with dependable support.
              </p>
              <p>
                The result is a single, accountable partner for the technology
                that keeps your operation secure, powered and connected.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-7">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-accent-soft text-accent-2">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {p.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <Stats />
      <Advantages />
      <CTA />
    </>
  );
}
