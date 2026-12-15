import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Post not found" };
  }
  return {
    title: `${post.title} — Daniele Zanfardino`,
    description: post.summary || undefined,
  };
}

function formatDate(date: string) {
  if (!date) return "";
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[var(--paper)] text-[var(--ink)]">
      <div className="absolute inset-0 site-atmosphere opacity-70" aria-hidden />
      <div className="absolute inset-0 site-grain" aria-hidden />
      <SiteHeader />

      <article className="relative mx-auto max-w-3xl px-6 pb-24 pt-28 sm:px-10 lg:px-0">
        <Link
          href="/blog"
          className="text-sm font-semibold text-[var(--pine-deep)] underline decoration-[var(--fog)] underline-offset-4 transition hover:decoration-[var(--pine)]"
        >
          ← Writing
        </Link>

        <p className="mt-10 text-sm font-medium text-[var(--ink-soft)]">
          {formatDate(post.date)}
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
          {post.title}
        </h1>
        {post.summary ? (
          <p className="mt-5 text-xl leading-relaxed text-[var(--ink-soft)]">
            {post.summary}
          </p>
        ) : null}

        <div
          className="prose-blog mt-12 space-y-5 text-lg leading-relaxed text-[var(--ink-soft)] [&_a]:font-medium [&_a]:text-[var(--pine-deep)] [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.02em] [&_h2]:text-[var(--ink)] [&_h3]:mt-8 [&_h3]:font-[family-name:var(--font-display)] [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[var(--ink)] [&_li]:ml-5 [&_li]:list-disc [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-[var(--ink)] [&_ul]:space-y-2"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>

      <SiteFooter />
    </main>
  );
}
