import { education, languages } from "@/lib/content";

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-[var(--line)] bg-[var(--panel)]/55 py-20 sm:py-24"
    >
      <div className="site-shell grid gap-16 lg:grid-cols-2">
        <div>
          <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--ember-deep)]">
            Education
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Study and coaching
          </h2>
          <ul className="mt-10 space-y-7">
            {education.map((item) => (
              <li key={`${item.title}-${item.org}`}>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-[-0.02em] text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[var(--ink-soft)]">{item.org}</p>
                {item.detail ? (
                  <p className="mt-1 text-sm font-semibold text-[var(--ember-deep)]">
                    {item.detail}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--ember-deep)]">
            Languages
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            Spoken languages
          </h2>
          <ul className="mt-10 space-y-5">
            {languages.map((lang) => (
              <li
                key={lang.name}
                className="flex items-baseline justify-between gap-6 border-b border-[var(--line)] pb-4"
              >
                <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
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
