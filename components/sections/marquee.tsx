const PARTNERS = [
  "Caterpillar",
  "Cummins",
  "Hikvision",
  "Dahua",
  "Dell",
  "HP Enterprise",
  "Cisco",
  "Fortinet",
  "APC",
  "Perkins",
];

export function Marquee() {
  return (
    <section className="border-y border-line bg-surface/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-faint">
          Building on technology from industry-leading brands
        </p>
      </div>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-16 pr-16">
          {[...PARTNERS, ...PARTNERS].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap text-xl font-semibold text-muted/50 transition-colors hover:text-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
