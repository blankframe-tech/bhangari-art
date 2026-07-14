import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

const STATUS_LABEL: Record<Project["status"], string> = {
  completed: "Completed",
  "in-progress": "In the shop",
  sold: "Sold",
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-panel">
        <Image
          src={project.hero}
          alt={`${project.name} — ${project.vehicle}`}
          fill
          sizes="(min-width: 1024px) 320px, 90vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg text-foreground">{project.name}</h3>
        <span className="whitespace-nowrap text-xs text-muted">
          {STATUS_LABEL[project.status]}
        </span>
      </div>
      <p className="mt-1 text-sm text-muted">
        {project.vehicle}
        {project.year ? ` · ${project.year}` : ""}
      </p>
    </Link>
  );
}
