import { SearchCheck, PencilRuler, Wrench, LifeBuoy } from "lucide-react";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const STEPS = [
  {
    icon: SearchCheck,
    step: "01",
    title: "Consult",
    body: "We assess your site, risks and requirements to scope the right solution and budget.",
  },
  {
    icon: PencilRuler,
    step: "02",
    title: "Design",
    body: "We engineer the system — equipment, layout, redundancy — around your real needs.",
  },
  {
    icon: Wrench,
    step: "03",
    title: "Deploy",
    body: "We supply, install and commission cleanly, with minimal disruption to operations.",
  },
  {
    icon: LifeBuoy,
    step: "04",
    title: "Support",
    body: "We stay on with preventive and corrective maintenance for the long run.",
  },
];

export function Process() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              A clear path from{" "}
              <span className="text-gradient">idea to uptime</span>
            </>
          }
          description="Every engagement follows the same disciplined path, so you always know what happens next."
        />

        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-line-strong to-transparent md:block" />
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.step} delay={i * 0.1} className="relative">
                <div className="flex flex-col gap-4">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-line-strong bg-elevated text-accent-2">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="font-display text-xs font-bold tracking-widest text-faint">
                      {s.step}
                    </span>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {s.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
