import { ArrowRight, PhoneCall } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { GridBackground, Glow } from "@/components/common/grid-background";
import { Reveal } from "@/components/common/reveal";
import { siteConfig } from "@/lib/site-config";

export function CTA() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-surface px-6 py-16 text-center sm:px-16 sm:py-20">
            <GridBackground />
            <Glow className="left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2" />

            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold sm:text-4xl lg:text-5xl">
              Ready to secure, power and connect{" "}
              <span className="text-gradient">your operation?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-muted sm:text-lg">
              Tell us what you need. We&apos;ll scope a turnkey solution and give
              you a clear, no-obligation proposal.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="lg">
                Request a quote
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink
                href={`mailto:${siteConfig.contact.email}`}
                size="lg"
                variant="outline"
              >
                <PhoneCall className="h-4 w-4" />
                Talk to an engineer
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
