import { profile } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-[var(--line)] px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="absolute inset-0 site-atmosphere opacity-70" aria-hidden />
      <div className="absolute inset-0 site-grain" aria-hidden />

      <div className="relative mx-auto max-w-7xl">
        <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
          Contact
        </p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
          Let’s talk about your team
        </h2>
        <p className="mt-4 max-w-xl text-lg text-[var(--ink-soft)]">
          Open to conversations with people hiring engineering leaders.
        </p>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-lg">
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-[var(--ink)] underline decoration-[var(--fog)] underline-offset-4 transition hover:text-[var(--pine-deep)] hover:decoration-[var(--pine)]"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--ink)] underline decoration-[var(--fog)] underline-offset-4 transition hover:text-[var(--pine-deep)] hover:decoration-[var(--pine)]"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--ink)] underline decoration-[var(--fog)] underline-offset-4 transition hover:text-[var(--pine-deep)] hover:decoration-[var(--pine)]"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
