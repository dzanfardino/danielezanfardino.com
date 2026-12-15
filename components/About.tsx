import { focusPoints, profile } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="relative border-t border-[var(--line)] py-20 sm:py-24">
      <div className="site-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--ember-deep)]">
            About
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Engineering leadership that ships platforms
          </h2>
        </div>

        <div>
          <ul className="grid gap-6 sm:grid-cols-3">
            {focusPoints.map((point) => (
              <li key={point.label}>
                <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.16em] text-[var(--ember-deep)]">
                  {point.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                  {point.text}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-3xl text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            {profile.about}
          </p>
        </div>
      </div>
    </section>
  );
}
