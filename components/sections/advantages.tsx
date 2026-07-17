import {
  Handshake,
  ShieldCheck,
  Wallet,
  Headset,
  Layers,
  MapPin,
} from "lucide-react";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const ADVANTAGES = [
  {
    icon: Handshake,
    title: "Turnkey delivery",
    body: "One partner for consultation, design, supply, installation and support — no juggling vendors.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability first",
    body: "Optimum preventive and corrective support from the onset, for low failure risk and high uptime.",
  },
  {
    icon: Wallet,
    title: "Cost control",
    body: "Calculation reliability and running-cost control across the full equipment lifecycle.",
  },
  {
    icon: Layers,
    title: "Right-sized engineering",
    body: "Systems scoped to your real requirements — no over-provisioning, no painful resizing later.",
  },
  {
    icon: Headset,
    title: "Lifetime support",
    body: "We stay accountable after go-live with responsive maintenance and clear escalation.",
  },
  {
    icon: MapPin,
    title: "Local expertise",
    body: "Islamabad-based team that understands local infrastructure, power realities and standards.",
  },
];

export function Advantages() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Tech Mind"
          title={
            <>
              Built to be <span className="text-gradient">depended on</span>
            </>
          }
          description="In a new era where it is difficult to select the right technology, we take on that complexity so you don't have to."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGES.map((a, i) => {
            const Icon = a.icon;
            return (
              <Reveal key={a.title} delay={(i % 3) * 0.08}>
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent/30">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-accent-soft text-accent-2">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="text-lg font-semibold">{a.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{a.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
