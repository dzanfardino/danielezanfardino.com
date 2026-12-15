import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Writing — Daniele Zanfardino",
  description: "Notes on engineering leadership and software delivery.",
};

function formatDate(date: string) {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[var(--paper)] text-[var(--ink)]">
      <div className="absolute inset-0 site-atmosphere opacity-80" aria-hidden />
      <div className="absolute inset-0 site-grain" aria-hidden />
      <SiteHeader />

      <div className="relative mx-auto max-w-3xl px-6 pb-24 pt-28 sm:px-10 lg:px-0">
        <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
          Writing
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
          Blog
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--ink-soft)]">
          Articles on engineering leadership, delivery, and building teams.
        </p>

        {posts.length === 0 ? (
          <div className="mt-14 border-t border-[var(--line)] pt-10">
            <p className="text-lg leading-relaxed text-[var(--ink-soft)]">
              Nothing published yet. Add a Markdown file under{" "}
              <code className="rounded bg-black/[0.04] px-1.5 py-0.5 text-[0.95em]">
                content/blog
              </code>
              , set front matter (`title`, `date`, `summary`), and leave{" "}
              <code className="rounded bg-black/[0.04] px-1.5 py-0.5 text-[0.95em]">
                draft
              </code>{" "}
              off or `false`.
            </p>
            <p className="mt-4 text-[var(--ink-soft)]">
              See{" "}
              <code className="rounded bg-black/[0.04] px-1.5 py-0.5 text-[0.95em]">
                content/blog/_example-draft.md
              </code>{" "}
              for a template (drafts stay unpublished).
            </p>
          </div>
        ) : (
          <ul className="mt-14">
            {posts.map((post) => (
              <li
                key={post.slug}
                className="border-t border-[var(--line)] py-10 first:border-t-0 first:pt-0"
              >
                <Link href={`/blog/${post.slug}`} className="group block">
                  <p className="text-sm font-medium text-[var(--ink-soft)]">
                    {formatDate(post.date)}
                  </p>
                  <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] transition group-hover:text-[var(--pine-deep)]">
                    {post.title}
                  </h2>
                  {post.summary ? (
                    <p className="mt-3 leading-relaxed text-[var(--ink-soft)]">
                      {post.summary}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <SiteFooter />
    </main>
  );
}
