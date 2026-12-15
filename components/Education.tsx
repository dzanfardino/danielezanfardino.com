import { education, languages } from "@/lib/content";

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-[var(--line)] px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
            Education
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Study and coaching
          </h2>
          <ul className="mt-10 space-y-8">
            {education.map((item) => (
              <li key={`${item.title}-${item.org}`}>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[var(--ink-soft)]">{item.org}</p>
                {item.detail ? (
                  <p className="mt-1 text-sm font-medium text-[var(--pine-deep)]">
                    {item.detail}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
            Languages
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Spoken languages
          </h2>
          <ul className="mt-10 space-y-6">
            {languages.map((lang) => (
              <li
                key={lang.name}
                className="flex items-baseline justify-between gap-6 border-b border-[var(--line)] pb-4"
              >
                <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
                  {lang.name}
                </span>
                <span className="text-[var(--ink-soft)]">{lang.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
