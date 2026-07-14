import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { PrimaryCallButton, SecondaryCallButton } from "@/components/CTAButtons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Bhangari",
  description:
    "Get in touch with Bhangari in Moghbazar, Wireless, Dhaka — call for restoration bookings or to buy/sell a classic bike or scooter.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
      <SectionHeading eyebrow="Get in Touch" title="Contact" />

      <div className="mt-16 grid gap-16 md:grid-cols-2">
        <div className="space-y-10">
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
              Visit the shop
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-foreground">
              {site.location}
            </p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
              Call
            </h3>
            <div className="mt-3 space-y-4">
              <div>
                <p className="text-lg text-foreground">
                  <a href={site.phones.salesTel} className="hover:text-accent">
                    {site.phones.restoration}
                  </a>
                </p>
                <p className="text-sm text-muted">Restoration &amp; support</p>
              </div>
              <div>
                <p className="text-lg text-foreground">
                  <a href={site.phones.buySellTel} className="hover:text-accent">
                    {site.phones.buySell}
                  </a>
                </p>
                <p className="text-sm text-muted">Buy &amp; sell</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-muted">
              Follow along
            </h3>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <a href={site.social.instagram} target="_blank" rel="noreferrer" className="text-foreground hover:text-accent">
                Instagram — {site.social.instagramHandle}
              </a>
              <a href={site.social.tiktok} target="_blank" rel="noreferrer" className="text-foreground hover:text-accent">
                TikTok — {site.social.tiktokHandle}
              </a>
              <a href={site.social.youtube} target="_blank" rel="noreferrer" className="text-foreground hover:text-accent">
                YouTube — {site.social.youtubeHandle}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <PrimaryCallButton />
            <SecondaryCallButton />
          </div>
        </div>

        <div className="overflow-hidden">
          <iframe
            title="Bhangari location — Moghbazar, Wireless, Dhaka"
            src="https://www.google.com/maps?q=Moghbazar+Wireless+Dhaka+Bangladesh&output=embed"
            className="h-full min-h-[380px] w-full"
            style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <p className="mt-20 max-w-lg text-sm leading-relaxed text-muted">
        We currently work by phone and in person — call ahead before dropping
        by, especially if you&apos;re bringing a vehicle in or want to see
        something from the showroom.
      </p>
    </div>
  );
}
