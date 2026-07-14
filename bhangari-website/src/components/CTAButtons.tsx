import { site } from "@/lib/site";

export function PrimaryCallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.phones.salesTel}
      className={`inline-flex items-center justify-center border border-foreground px-6 py-3 text-sm text-foreground transition-colors hover:border-accent hover:text-accent ${className}`}
    >
      Call to book — {site.phones.restoration}
    </a>
  );
}

export function SecondaryCallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.phones.buySellTel}
      className={`inline-flex items-center justify-center text-sm text-muted underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent ${className}`}
    >
      Buy / sell — {site.phones.buySell}
    </a>
  );
}
