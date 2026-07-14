import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrimaryCallButton } from "@/components/CTAButtons";
import ProjectCard from "@/components/ProjectCard";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Bhangari`,
    description: project.tagline,
  };
}

const STATUS_LABEL: Record<string, string> = {
  completed: "Completed",
  "in-progress": "In the shop",
  sold: "Sold",
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <Image
          src={project.hero}
          alt={`${project.name} — ${project.vehicle}`}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-14 pt-32 sm:px-8">
          <Link href="/projects" className="text-sm text-muted hover:text-foreground">
            ← All projects
          </Link>
          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted">
            {project.vehicle}
            {project.year ? ` · ${project.year}` : ""} · {STATUS_LABEL[project.status]}
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium sm:text-6xl">
            {project.name}
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 sm:px-8">
        <div className="grid gap-16 md:grid-cols-3">
          <div className="md:col-span-2 space-y-5">
            {project.story.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
              Scope of work
            </h3>
            <ul className="mt-4 space-y-3">
              {project.scope.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-foreground">
                  {item}
                </li>
              ))}
            </ul>
            <PrimaryCallButton className="mt-8" />
          </div>
        </div>

        {project.gallery.length > 0 && (
          <div className="mt-20">
            <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
              Gallery
            </h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {project.gallery.map((src) => (
                <div key={src} className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={src}
                    alt={`${project.name} detail`}
                    fill
                    sizes="(min-width: 768px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-line bg-panel">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8">
          <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
            More projects
          </h3>
          <div className="mt-8 grid gap-x-8 gap-y-14 sm:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
