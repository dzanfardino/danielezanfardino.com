import { experience } from "@/lib/content";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative border-t border-[var(--line)] px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
          Experience
        </p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
          Roles and ownership
        </h2>

        <ol className="mt-14 space-y-0">
          {experience.map((role) => (
            <li
              key={`${role.company}-${role.title}-${role.dates}`}
              className="grid gap-4 border-t border-[var(--line)] py-10 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] md:gap-10"
            >
              <p className="pt-1 text-sm font-medium tracking-wide text-[var(--ink-soft)]">
                {role.dates}
              </p>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                  {role.title}
                </h3>
                <p className="mt-1 text-base font-medium text-[var(--pine-deep)]">
                  {role.company}
                </p>
                {role.summary ? (
                  <p className="mt-4 max-w-3xl leading-relaxed text-[var(--ink-soft)]">
                    {role.summary}
                  </p>
                ) : null}
                {role.highlights?.length ? (
                  <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-[var(--ink-soft)] marker:text-[var(--pine)]">
                    {role.highlights.map((item) => (
                      <li key={item} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
