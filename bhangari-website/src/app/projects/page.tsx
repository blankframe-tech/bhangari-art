import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — Bhangari",
  description:
    "Every restoration and restomod that has come out of the Bhangari workshop — each one a project with its own name and its own story.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
      <SectionHeading eyebrow="The Workshop" title="Projects" />
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
        Every machine that comes through Bhangari gets a name and a story of
        its own. Some are Vespas, some are vintage motorcycles, all of them
        get the same standard of work.
      </p>

      <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
