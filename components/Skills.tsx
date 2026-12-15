import { skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[var(--line)] px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
          Skills
        </p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
          How I lead and build
        </h2>

        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.name}>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-[-0.01em] text-[var(--ink)]">
                {group.name}
              </h3>
              <ul className="mt-4 space-y-2 text-[var(--ink-soft)]">
                {group.items.map((item) => (
                  <li key={item} className="leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
