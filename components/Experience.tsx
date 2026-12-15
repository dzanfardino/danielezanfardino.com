import { experience } from "@/lib/content";

export function Experience() {
  const [current, ...earlier] = experience;

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--line)] bg-[var(--panel)]/55 py-20 sm:py-24"
    >
      <div className="site-shell">
        <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--ember-deep)]">
          Experience
        </p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
          Current ownership, then the path here
        </h2>

        {current ? (
          <article className="mt-12 border-l-4 border-[var(--ember)] bg-[var(--paper)] py-8 pl-6 pr-4 sm:pl-8 sm:pr-8">
            <p className="text-sm font-semibold tracking-wide text-[var(--ember-deep)]">
              {current.dates}
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-1 text-base font-semibold text-[var(--ink-soft)]">
              {current.company}
            </p>
            {current.summary ? (
              <p className="mt-5 max-w-3xl leading-relaxed text-[var(--ink-soft)]">
                {current.summary}
              </p>
            ) : null}
            {current.highlights?.length ? (
              <ul className="mt-5 max-w-3xl list-disc space-y-2.5 pl-5 text-[var(--ink-soft)] marker:text-[var(--ember)]">
                {current.highlights.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ) : null}

        <ol className="mt-4">
          {earlier.map((role) => (
            <li
              key={`${role.company}-${role.title}-${role.dates}`}
              className="grid gap-2 border-t border-[var(--line)] py-7 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8"
            >
              <p className="pt-1 text-sm font-medium text-[var(--ink-soft)]">
                {role.dates}
              </p>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-[-0.01em] text-[var(--ink)] sm:text-xl">
                  {role.title}
                  <span className="font-semibold text-[var(--ink-soft)]">
                    {" "}
                    · {role.company}
                  </span>
                </h3>
                {role.summary ? (
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
                    {role.summary}
                  </p>
                ) : null}
                {role.highlights?.length ? (
                  <ul className="mt-3 max-w-3xl list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-soft)] marker:text-[var(--ember)]">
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
