import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/common/project-card";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

export function FeaturedProjects() {
  const featured = projects.slice(0, 3);
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Solutions delivered{" "}
                <span className="text-gradient">on the ground</span>
              </>
            }
            description="A snapshot of surveillance, power and infrastructure projects across Islamabad and beyond."
          />
          <Link
            href="/projects"
            className="group hidden shrink-0 items-center gap-2 text-sm font-medium text-accent-2 sm:flex"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProjectCard project={p} className="h-full" />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex sm:hidden">
          <Link
            href="/projects"
            className="group flex items-center gap-2 text-sm font-medium text-accent-2"
          >
            View all projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
