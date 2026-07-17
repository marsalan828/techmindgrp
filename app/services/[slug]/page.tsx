import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { getService, services } from "@/lib/services";
import { GridBackground, Glow } from "@/components/common/grid-background";
import { Eyebrow } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import { ButtonLink } from "@/components/ui/button";
import { CTA } from "@/components/sections/cta";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line pt-32 pb-16 sm:pt-40 sm:pb-20">
        <GridBackground />
        <Glow className="right-0 top-0 h-80 w-[36rem]" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> All services
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="flex flex-col gap-5">
              <Eyebrow>{service.short}</Eyebrow>
              <h1 className="text-balance text-4xl font-bold sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
              <p className="text-lg font-medium text-accent-2">
                {service.tagline}
              </p>
              <p className="max-w-2xl text-pretty text-muted sm:text-lg">
                {service.description}
              </p>
              <div className="mt-2">
                <ButtonLink href="/contact">
                  Request a quote <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative aspect-square overflow-hidden rounded-3xl border border-line-strong glass p-10">
                <GridBackground fade={false} className="opacity-60" />
                <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-[#05070d]">
                    <Icon className="h-10 w-10" strokeWidth={1.6} />
                  </div>
                  <div className="font-display text-5xl font-bold text-gradient">
                    {service.stat.value}
                  </div>
                  <p className="text-sm text-muted">{service.stat.label}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + benefits */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
            <Reveal className="flex flex-col gap-4 text-pretty text-muted sm:text-lg">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Overview
              </h2>
              {service.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-line bg-surface p-7">
                <h3 className="text-lg font-semibold">Key benefits</h3>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-sm text-muted">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-2">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative py-4 pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold sm:text-3xl">What we deliver</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {service.capabilities.map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 0.08}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-line glass p-7">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-elevated font-display text-sm font-bold text-accent-2">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="relative pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-line bg-surface p-8">
            <h2 className="text-lg font-semibold">Explore other services</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {others.map((o) => {
                const OIcon = o.icon;
                return (
                  <Link
                    key={o.slug}
                    href={`/services/${o.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-line bg-background/40 p-4 transition-colors hover:border-accent/40"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent-2">
                      <OIcon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span className="text-sm font-medium">{o.short}</span>
                    <ArrowRight className="ml-auto h-4 w-4 text-faint transition-all group-hover:translate-x-1 group-hover:text-accent-2" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
