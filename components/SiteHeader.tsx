import Link from "next/link";
import { profile } from "@/lib/content";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/blog", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <div className="absolute inset-x-0 top-0 z-20 px-6 pt-6 sm:px-10 lg:px-14">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-[var(--ink)] transition hover:text-[var(--pine-deep)]"
        >
          {profile.name.split(" ")[0]}
        </Link>
        <ul className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm font-medium text-[var(--ink-soft)]">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="transition hover:text-[var(--pine-deep)]"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
