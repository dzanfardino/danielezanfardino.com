import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";

type WritingProps = {
  posts: BlogPostMeta[];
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

export function Writing({ posts }: WritingProps) {
  return (
    <section
      id="writing"
      className="relative border-t border-[var(--line)] px-6 py-20 sm:px-10 sm:py-24 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pine)]">
              Writing
            </p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              Notes on engineering leadership
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-[var(--pine-deep)] underline decoration-[var(--fog)] underline-offset-4 transition hover:decoration-[var(--pine)]"
          >
            All posts
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-[var(--ink-soft)]">
            No posts published yet. New articles go in{" "}
            <code className="rounded bg-black/[0.04] px-1.5 py-0.5 text-[0.95em]">
              content/blog
            </code>{" "}
            as Markdown files.
          </p>
        ) : (
          <ul className="mt-12 space-y-0">
            {posts.slice(0, 3).map((post) => (
              <li
                key={post.slug}
                className="border-t border-[var(--line)] py-8 first:border-t-0 first:pt-0"
              >
                <Link href={`/blog/${post.slug}`} className="group block max-w-3xl">
                  <p className="text-sm font-medium text-[var(--ink-soft)]">
                    {formatDate(post.date)}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-semibold tracking-[-0.02em] text-[var(--ink)] transition group-hover:text-[var(--pine-deep)] sm:text-2xl">
                    {post.title}
                  </h3>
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
    </section>
  );
}
