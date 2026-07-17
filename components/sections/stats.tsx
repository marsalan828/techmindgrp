import { StatCounter } from "@/components/common/stat-counter";
import { Reveal } from "@/components/common/reveal";

const STATS = [
  { value: "8", label: "Years delivering solutions", suffix: "+" },
  { value: "150", label: "Projects completed", suffix: "+" },
  { value: "1200", label: "KVA power installed", suffix: "+" },
  { value: "4", label: "Core solution areas", suffix: "" },
];

export function Stats() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="flex flex-col items-center gap-2 bg-surface px-6 py-10 text-center"
            >
              <div className="font-display text-4xl font-bold text-foreground sm:text-5xl">
                <StatCounter value={s.value} />
                <span className="text-gradient">{s.suffix}</span>
              </div>
              <p className="text-sm text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
