import Image from "next/image";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <header className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 site-atmosphere" aria-hidden />
      <div className="absolute inset-0 site-grain" aria-hidden />

      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="flex flex-col justify-end px-6 pb-16 pt-24 sm:px-10 sm:pb-20 lg:justify-center lg:px-14 lg:py-24 xl:px-16">
          <p className="anim-rise font-[family-name:var(--font-display)] text-[clamp(2.75rem,8vw,5.25rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[var(--ink)]">
            {profile.name}
          </p>

          <div className="anim-rule delay-1 mt-7 h-px w-24 bg-[var(--pine)] sm:mt-8" />

          <h1 className="anim-rise delay-2 mt-7 max-w-xl font-[family-name:var(--font-display)] text-[clamp(1.35rem,2.6vw,1.85rem)] font-semibold leading-snug tracking-[-0.02em] text-[var(--ink)] sm:mt-8">
            {profile.title}
          </h1>

          <p className="anim-rise delay-3 mt-4 max-w-lg text-[1.05rem] leading-relaxed text-[var(--ink-soft)] sm:text-lg">
            {profile.headline}
          </p>

          <div className="anim-rise delay-4 mt-9 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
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

        <div className="relative min-h-[52vh] lg:min-h-full">
          <div className="absolute inset-0 anim-image delay-1">
            <Image
              src="/daniele-portrait.png"
              alt="Portrait of Daniele Zanfardino"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-[center_18%] lg:object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[var(--paper)] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[var(--paper)] lg:via-transparent lg:to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </header>
  );
}
