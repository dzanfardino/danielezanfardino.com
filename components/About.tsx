import { profile } from "@/lib/content";

export function About() {
  return (
    <section
      id="about"
      className="relative border-t border-[var(--line)] px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
            About
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Software engineering leadership
          </h2>
        </div>
        <p className="max-w-3xl text-lg leading-relaxed text-[var(--ink-soft)] sm:text-xl sm:leading-relaxed">
          {profile.about}
        </p>
      </div>
    </section>
  );
}
