import { MapPin } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:border-accent/40 hover:-translate-y-1",
        className
      )}
    >
      {/* Placeholder cover */}
      <div
        className={cn(
          "relative aspect-[16/10] w-full bg-gradient-to-br",
          project.accent
        )}
      >
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <span className="absolute left-4 top-4 rounded-full border border-line-strong bg-background/60 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {project.category}
        </span>
        <span className="absolute bottom-4 right-4 text-4xl font-bold text-white/10">
          {project.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="flex items-center gap-1.5 text-xs text-faint">
            <MapPin className="h-3.5 w-3.5" /> {project.client} · {project.location}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

        <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-4">
          {project.metrics.map((m) => (
            <div key={m.label} className="flex flex-col">
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-lg font-bold text-accent-2">{m.value}</dd>
              <span className="text-[11px] leading-tight text-faint">
                {m.label}
              </span>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
