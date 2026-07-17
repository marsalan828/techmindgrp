import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/lib/services";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  const Icon = service.icon;
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-line glass p-7 transition-all duration-300 hover:border-accent/40 hover:-translate-y-1",
        className
      )}
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/20 opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-accent-soft text-accent-2">
          <Icon className="h-6 w-6" strokeWidth={1.6} />
        </div>
        <ArrowUpRight className="h-5 w-5 text-faint transition-all duration-300 group-hover:text-accent-2 group-hover:rotate-0 group-hover:-translate-y-0.5" />
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-semibold">{service.title}</h3>
        <p className="text-sm leading-relaxed text-muted">
          {service.description}
        </p>
      </div>

      <span className="mt-auto text-sm font-medium text-accent-2">
        Explore service →
      </span>
    </Link>
  );
}
