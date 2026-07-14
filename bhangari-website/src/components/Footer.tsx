import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <span className="font-display text-lg text-foreground">{site.name}</span>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {site.description}
          </p>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.18em] text-muted">Visit</h3>
          <p className="mt-3 text-sm leading-relaxed text-foreground">{site.location}</p>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.18em] text-muted">Call</h3>
          <ul className="mt-3 space-y-2 text-sm text-foreground">
            <li>
              <a href={site.phones.salesTel} className="hover:text-accent">
                {site.phones.restoration}
              </a>
              <span className="text-muted"> — restoration</span>
            </li>
            <li>
              <a href={site.phones.buySellTel} className="hover:text-accent">
                {site.phones.buySell}
              </a>
              <span className="text-muted"> — buy &amp; sell</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line px-6 py-6 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {site.name}</p>
          <div className="flex gap-5">
            <a href={site.social.instagram} target="_blank" rel="noreferrer" className="hover:text-foreground">
              Instagram
            </a>
            <a href={site.social.tiktok} target="_blank" rel="noreferrer" className="hover:text-foreground">
              TikTok
            </a>
            <a href={site.social.youtube} target="_blank" rel="noreferrer" className="hover:text-foreground">
              YouTube
            </a>
            <Link href="/contact" className="hover:text-foreground">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
