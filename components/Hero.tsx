import { profile } from "@/lib/content";

export function Hero() {
  return (
    <header className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 site-atmosphere" aria-hidden />
      <div className="absolute inset-0 site-grain" aria-hidden />

      <div className="relative site-shell grid min-h-[100svh] items-center gap-10 pb-16 pt-28 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:pb-20 lg:pt-24">
        <div className="max-w-xl">
          <p className="anim-rise font-[family-name:var(--font-display)] text-[clamp(2.6rem,7vw,4.75rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-[var(--ink)]">
            {profile.name}
          </p>

          <div className="anim-rule delay-1 mt-7 h-1 w-16 bg-[var(--ember)]" />

          <h1 className="anim-rise delay-2 mt-7 font-[family-name:var(--font-display)] text-[clamp(1.35rem,2.4vw,1.75rem)] font-bold leading-snug tracking-[-0.02em] text-[var(--ink)]">
            {profile.title}
          </h1>

          <p className="anim-rise delay-3 mt-4 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            {profile.headline}
          </p>

          <div className="anim-rise delay-4 mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center bg-[var(--ink)] px-5 py-3 text-sm font-semibold tracking-wide text-[var(--paper)] transition hover:bg-[var(--ember-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
            >
              Email me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-[var(--ink)]/20 bg-white/50 px-5 py-3 text-sm font-semibold tracking-wide text-[var(--ink)] transition hover:border-[var(--ember)] hover:text-[var(--ember-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
            >
              LinkedIn
            </a>
            <a
              href="#experience"
              className="inline-flex items-center justify-center px-2 py-3 text-sm font-semibold tracking-wide text-[var(--ink-soft)] underline decoration-[var(--fog)] underline-offset-4 transition hover:text-[var(--ember-deep)] hover:decoration-[var(--ember)]"
            >
              Experience
            </a>
          </div>
        </div>

        <div
          className="anim-plane relative hidden min-h-[22rem] lg:block lg:min-h-[28rem]"
          aria-hidden
        >
          <div className="hero-geometry absolute inset-0" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 xl:p-10">
            <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
              Now
            </p>
            <p className="mt-3 max-w-xs font-[family-name:var(--font-display)] text-2xl font-bold leading-tight tracking-[-0.02em] text-white xl:text-3xl">
              Engineering leadership for product &amp; operational platforms
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Utilities quoting and sales stack — redesign/rewrite with rollout
              across hundreds of stores.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
