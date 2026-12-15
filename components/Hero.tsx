import { profile } from "@/lib/content";

export function Hero() {
  return (
    <header className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 site-atmosphere" aria-hidden />
      <div className="absolute inset-0 site-grain" aria-hidden />
      <div
        className="anim-image pointer-events-none absolute -right-24 top-[-10%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_68%)] delay-1"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-5xl flex-col justify-center px-6 py-24 sm:px-10 lg:px-14 xl:px-16">
        <p className="anim-rise font-[family-name:var(--font-display)] text-[clamp(3rem,10vw,6rem)] font-bold leading-[0.9] tracking-[-0.045em] text-[var(--ink)]">
          {profile.name}
        </p>

        <div className="anim-rule delay-1 mt-8 h-px w-28 bg-[var(--pine)]" />

        <h1 className="anim-rise delay-2 mt-8 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(1.4rem,3vw,2rem)] font-semibold leading-snug tracking-[-0.02em] text-[var(--ink)]">
          {profile.title}
        </h1>

        <p className="anim-rise delay-3 mt-5 max-w-xl text-[1.1rem] leading-relaxed text-[var(--ink-soft)] sm:text-xl">
          {profile.headline}
        </p>

        <div className="anim-rise delay-4 mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center rounded-md bg-[var(--pine)] px-5 py-3 text-sm font-semibold tracking-wide text-[var(--paper)] transition hover:bg-[var(--pine-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pine)]"
          >
            Email me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-[var(--line)] bg-white/40 px-5 py-3 text-sm font-semibold tracking-wide text-[var(--ink)] backdrop-blur-sm transition hover:border-[var(--pine)] hover:text-[var(--pine-deep)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pine)]"
          >
            LinkedIn
          </a>
          <a
            href="#experience"
            className="inline-flex items-center justify-center px-2 py-3 text-sm font-semibold tracking-wide text-[var(--ink-soft)] underline decoration-[var(--fog)] underline-offset-4 transition hover:text-[var(--pine-deep)] hover:decoration-[var(--pine)]"
          >
            See experience
          </a>
        </div>
      </div>
    </header>
  );
}
