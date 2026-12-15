import { skillGroups } from "@/lib/content";

export function Skills() {
  const [leadership, ...rest] = skillGroups;

  return (
    <section id="skills" className="relative border-t border-[var(--line)] py-20 sm:py-24">
      <div className="site-shell">
        <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--ember-deep)]">
          Skills
        </p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
          How I lead and build
        </h2>

        {leadership ? (
          <div className="mt-12 border-t border-[var(--line)] pt-8">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--ink)]">
              {leadership.name}
            </h3>
            <p className="mt-4 max-w-4xl text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
              {leadership.items.join(" · ")}
            </p>
          </div>
        ) : null}

        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((group) => (
            <div key={group.name}>
              <h3 className="font-[family-name:var(--font-display)] text-base font-bold tracking-[-0.01em] text-[var(--ink)]">
                {group.name}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--ink-soft)]">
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
