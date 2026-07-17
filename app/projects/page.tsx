import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ProjectCard } from "@/components/common/project-card";
import { Reveal } from "@/components/common/reveal";
import { CTA } from "@/components/sections/cta";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected surveillance, power, IT and data-center projects delivered by Tech Mind Group across Islamabad and beyond.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title={
          <>
            Projects delivered{" "}
            <span className="text-gradient">on the ground</span>
          </>
        }
        description="A selection of turnkey deployments across surveillance, power, IT equipment and data centers. Real assets and case-study detail can be added as your portfolio grows."
      />

      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <ProjectCard project={p} className="h-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
