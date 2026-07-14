import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { PrimaryCallButton, SecondaryCallButton } from "@/components/CTAButtons";
import { projects } from "@/lib/projects";
import { inventory } from "@/lib/inventory";
import { site } from "@/lib/site";

const FEATURED = projects.filter((p) =>
  ["aqua", "shundori", "muddy"].includes(p.slug)
);

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-end overflow-hidden">
        <Image
          src="/images/gallery/534770576_740417848790111_4175122073055552015_n.jpg"
          alt="Restored Vespa outside a teal colonial shopfront in Dhaka"
          fill
          priority
          className="object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-20 pt-40 sm:px-8">
          <p className="text-xs uppercase tracking-[0.18em] text-muted">
            Moghbazar, Wireless · Dhaka
          </p>
          <h1 className="mt-4 max-w-xl font-display text-4xl font-medium leading-[1.15] text-balance sm:text-6xl">
            Old machines, made right again.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
            {site.name} restores classic Vespas and vintage motorcycles, and
            paints cars — with quality, reliability and clean paperwork.
          </p>
          <div className="mt-8 flex flex-wrap gap-5">
            <PrimaryCallButton />
            <Link
              href="/projects"
              className="inline-flex items-center text-sm text-foreground underline decoration-line decoration-1 underline-offset-4 hover:decoration-accent"
            >
              See the projects
            </Link>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:px-8">
          <p className="font-display text-xl leading-relaxed text-balance sm:text-2xl">
            Vespas, mostly — sometimes a Honda, a Yamaha, a Bajaj. Every
            machine that comes through the shop is stripped down, rebuilt
            properly, and given a name of its own.
          </p>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <SectionHeading eyebrow="Selected Work" title="Recent projects" />
            <Link href="/projects" className="text-sm text-muted hover:text-foreground">
              All projects →
            </Link>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {FEATURED.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* FOR SALE */}
      <section className="border-t border-line bg-panel">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
          <SectionHeading eyebrow="In the Showroom" title="Currently for sale" />
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {inventory.map((item) => (
              <div key={item.slug}>
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.hero}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 360px, 90vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg">{item.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {item.blurb}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <SecondaryCallButton />
            <Link href="/for-sale" className="text-sm text-muted hover:text-foreground">
              See full inventory →
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <SectionHeading eyebrow="What We Do" title="Restoration & restomods" />
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                Full ground-up rebuilds — bodywork, engine, electrics — kept
                period-correct or built into a restomod, whichever you want.
              </p>
              <Link href="/services" className="mt-5 inline-block text-sm text-foreground underline decoration-line decoration-1 underline-offset-4 hover:decoration-accent">
                Explore restoration
              </Link>
            </div>
            <div>
              <SectionHeading eyebrow="Also Offered" title="Car paintwork" />
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                The same booth and prep standards that go into our
                motorcycle builds, applied to full car resprays.
              </p>
              <Link href="/services" className="mt-5 inline-block text-sm text-foreground underline decoration-line decoration-1 underline-offset-4 hover:decoration-accent">
                See paint services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:px-8">
          <SectionHeading
            eyebrow="Get in Touch"
            title="Bring us your project"
            align="center"
          />
          <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted">
            Call the shop and let&apos;s talk about it — restoration,
            restomod, or a respray.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <PrimaryCallButton />
            <SecondaryCallButton />
          </div>
        </div>
      </section>
    </>
  );
}
