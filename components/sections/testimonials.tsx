import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const TESTIMONIALS = [
  {
    quote:
      "Tech Mind handled our surveillance rollout end to end. The system is reliable, the coverage is complete, and their team was responsive throughout.",
    name: "Operations Director",
    company: "Corporate Tower, Islamabad",
  },
  {
    quote:
      "Their generator installation kept our production line running through every outage this year. Preventive maintenance has been spot on.",
    name: "Facility Manager",
    company: "Manufacturing Facility",
  },
  {
    quote:
      "The migration from our legacy servers was planned carefully and executed with zero downtime. A genuinely turnkey experience.",
    name: "IT Lead",
    company: "Financial Services Firm",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          className="mx-auto items-center"
          eyebrow="Client trust"
          title={
            <>
              What our clients <span className="text-gradient">say</span>
            </>
          }
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col gap-6 rounded-2xl border border-line glass p-8">
                <Quote className="h-8 w-8 text-accent/40" />
                <blockquote className="flex-1 text-pretty text-[15px] leading-relaxed text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="flex flex-col border-t border-line pt-5">
                  <span className="text-sm font-semibold text-foreground">
                    {t.name}
                  </span>
                  <span className="text-xs text-faint">{t.company}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
