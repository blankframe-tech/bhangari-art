import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { SecondaryCallButton } from "@/components/CTAButtons";
import { inventory } from "@/lib/inventory";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Sale — Bhangari",
  description:
    "Vespas and classic motorcycles currently for sale at Bhangari. Call to inquire and book a viewing — sales happen by phone, not online checkout.",
};

export default function ForSalePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
      <SectionHeading eyebrow="In the Showroom" title="For sale" />
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
        Everything below is sitting in the shop right now, fully gone through
        and ready to ride. We don&apos;t sell online — call{" "}
        <a href={site.phones.buySellTel} className="text-foreground underline decoration-line decoration-1 underline-offset-4 hover:decoration-accent">
          {site.phones.buySell}
        </a>{" "}
        to ask about price, condition, or to book a time to come see it.
      </p>

      <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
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
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <h3 className="font-display text-lg">{item.name}</h3>
              <span className="whitespace-nowrap text-xs text-muted">Available</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {item.blurb}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-muted">
              {item.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <SecondaryCallButton className="mt-5" />
          </div>
        ))}
      </div>

      <div className="mt-24 border-t border-line pt-16 text-center">
        <h3 className="font-display text-xl">Looking for something specific?</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Inventory changes as bikes sell and new ones come in. Call the buy
          &amp; sell line and tell us what you&apos;re after.
        </p>
        <SecondaryCallButton className="mt-6" />
      </div>
    </div>
  );
}
