import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { PrimaryCallButton } from "@/components/CTAButtons";

export const metadata: Metadata = {
  title: "Services — Bhangari",
  description:
    "Full restorations and restomods for classic Vespas and vintage motorcycles, plus premium paintwork for cars — from Bhangari, Dhaka.",
};

const PROCESS = [
  ["Consultation", "Tell us what you want out of it — original restoration, a restomod, or just reliability."],
  ["Strip & assess", "Every panel and component comes off before any quote is final."],
  ["Rebuild", "Engine, electrics, bodywork and paint, handled in-house, one system at a time."],
  ["Quality pass & papers", "A full shakedown, and documentation sorted so it's road-legal on day one."],
];

const WHY = [
  "Show-quality paintwork, colour-matched and hand-finished",
  "Engines rebuilt to be ridden daily, not just displayed",
  "Reliable even on genuinely old machines",
  "Legal, valid papers — every time",
];

export default function ServicesPage() {
  return (
    <div>
      <div className="mx-auto max-w-5xl px-6 pt-24 sm:px-8">
        <SectionHeading eyebrow="What We Do" title="Services" />
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
          Restoration is the core of the shop — Vespas most of all, plus
          classic motorcycles. We also paint cars, using the same booth and
          prep standards that go into every build.
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/gallery/586631896_821265527372009_2549012696339033749_n.jpg"
              alt="A restored Vespa PX finished in deep maroon"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl">Vespa &amp; motorcycle restoration</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              A full restoration means the machine comes apart down to the
              frame — bodywork straightened and resprayed, engines rebuilt,
              wiring redone, every worn part replaced or refurbished. Kept
              period-original, or built into a restomod — the standard
              doesn&apos;t change.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted">
              <li>Vespa — our specialty</li>
              <li>Classic Honda: CB750, CD200, Benly and more</li>
              <li>Yamaha RX and other vintage motorcycles</li>
              <li>Bajaj Chetak and other scooters</li>
            </ul>
          </div>
        </div>

        <div className="mt-28 grid gap-12 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-display text-2xl">Car paintwork</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Premium respray and bodywork for cars — full colour changes,
              panel repair, restomod-style detailing. Every surface is
              stripped and treated properly before paint touches it, so the
              finish holds up years later, not just for the photos.
            </p>
          </div>
          <div className="order-1 relative aspect-[4/5] overflow-hidden md:order-2">
            <Image
              src="/images/gallery/533530159_738392518992644_481263158202029982_n.jpg"
              alt="A custom cafe-racer build finished in silver and black"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-panel">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:px-8">
          <SectionHeading eyebrow="How It Works" title="The process" />
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map(([title, body]) => (
              <div key={title}>
                <h3 className="font-display text-lg">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:px-8">
        <SectionHeading eyebrow="Why It's Worth It" title="What you're paying for" align="center" />
        <ul className="mx-auto mt-10 max-w-md space-y-3 text-sm text-muted">
          {WHY.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="mt-10">
          <PrimaryCallButton />
        </div>
      </div>
    </div>
  );
}
