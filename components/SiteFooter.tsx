import Link from "next/link";
import { profile } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-[var(--ink-soft)] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-[family-name:var(--font-display)] font-medium text-[var(--ink)]">
          {profile.name}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <p>Engineering Team Lead at Facile.it</p>
          <Link
            href="/blog"
            className="font-medium text-[var(--ink)] underline decoration-[var(--fog)] underline-offset-4 transition hover:text-[var(--pine-deep)] hover:decoration-[var(--pine)]"
          >
            Writing
          </Link>
        </div>
      </div>
    </footer>
  );
}
