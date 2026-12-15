import { profile } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] px-6 py-8 sm:px-10 lg:px-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 text-sm text-[var(--ink-soft)] sm:flex-row sm:items-center sm:justify-between">
        <p className="font-[family-name:var(--font-display)] font-medium text-[var(--ink)]">
          {profile.name}
        </p>
        <p>Engineering Team Lead at Facile.it</p>
      </div>
    </footer>
  );
}
