import { profile } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-[var(--line)] py-20 sm:py-24">
      <div className="absolute inset-0 site-atmosphere opacity-80" aria-hidden />
      <div className="absolute inset-0 site-grain" aria-hidden />

      <div className="relative site-shell">
        <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.2em] text-[var(--ember-deep)]">
          Contact
        </p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
          Let’s talk about your engineering team
        </h2>
        <p className="mt-4 max-w-xl text-lg text-[var(--ink-soft)]">
          Open to conversations with people hiring engineering leaders.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center bg-[var(--ink)] px-5 py-3 text-sm font-semibold tracking-wide text-[var(--paper)] transition hover:bg-[var(--ember-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-[var(--ink)]/20 bg-white/60 px-5 py-3 text-sm font-semibold tracking-wide text-[var(--ink)] transition hover:border-[var(--ember)] hover:text-[var(--ember-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-[var(--ink)]/20 bg-white/60 px-5 py-3 text-sm font-semibold tracking-wide text-[var(--ink)] transition hover:border-[var(--ember)] hover:text-[var(--ember-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
