import type { Metadata } from "next";
import { Target, Eye, Gauge } from "lucide-react";
import { PageHeader } from "@/components/common/page-header";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import { Stats } from "@/components/sections/stats";
import { Advantages } from "@/components/sections/advantages";
import { CTA } from "@/components/sections/cta";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tech Mind Group is an Islamabad-based systems integrator delivering surveillance, power, IT and data-center solutions with a turnkey, reliability-first approach.",
};

const PILLARS = [
  {
    icon: Eye,
    title: "Our vision",
    body: "To be Pakistan's most dependable technology partner — the team organizations trust to secure, power and connect what matters most.",
  },
  {
    icon: Target,
    title: "Our mission",
    body: "To make choosing and running technology effortless by delivering complete, turnkey solutions backed by genuine, lifetime support.",
  },
  {
    icon: Gauge,
    title: "Our approach",
    body: "Right-sized engineering, reliable equipment and disciplined delivery — measured by uptime, cost control and client trust.",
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
        description="In a new era where it is difficult for organizations to select technologies for their own use, Tech Mind Group provides turnkey solutions with services — so you get outcomes, not just equipment."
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
                Founded in {siteConfig.established} and based in Blue Area,
                Islamabad, Tech Mind Group brings together four disciplines that
                most organizations otherwise have to source from separate
                vendors: surveillance, power, IT equipment and data centers.
              </p>
              <p>
                Pakistan continues to face growing power demand and an
                ever-shifting technology landscape. We exist to take that
                complexity off your plate — assessing your needs, engineering the
                right system, deploying it cleanly and standing behind it with
                preventive and corrective support.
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
