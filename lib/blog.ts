import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const postsDirectory = path.join(process.cwd(), "content/blog");

export type BlogPostMeta = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  draft?: boolean;
};

export type BlogPost = BlogPostMeta & {
  contentHtml: string;
};

function ensurePostsDirectory() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }
}

function parseMeta(slug: string, data: Record<string, unknown>): BlogPostMeta {
  const title = typeof data.title === "string" ? data.title : slug;
  const date = typeof data.date === "string" ? data.date : "";
  const summary = typeof data.summary === "string" ? data.summary : "";
  const draft = Boolean(data.draft);

  return { slug, title, date, summary, draft };
}

export function getPostSlugs(): string[] {
  ensurePostsDirectory();
  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getAllPosts(options?: { includeDrafts?: boolean }): BlogPostMeta[] {
  const includeDrafts = options?.includeDrafts ?? false;

  return getPostSlugs()
    .map((slug) => {
      const fullPath = path.join(postsDirectory, `${slug}.md`);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);
      return parseMeta(slug, data as Record<string, unknown>);
    })
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

function isSafeSlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(slug);
}

function resolvePostPath(slug: string): string | null {
  if (!isSafeSlug(slug)) {
    return null;
  }

  const known = new Set(getPostSlugs());
  if (!known.has(slug)) {
    return null;
  }

  const postsRoot = path.resolve(postsDirectory);
  const fullPath = path.resolve(postsDirectory, `${slug}.md`);
  const relative = path.relative(postsRoot, fullPath);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    return null;
  }

  return fullPath;
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const fullPath = resolvePostPath(slug);
  if (!fullPath || !fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);
  const meta = parseMeta(slug, data as Record<string, unknown>);

  if (meta.draft) {
    return null;
  }

  const processed = await remark().use(html).process(content);
  return {
    ...meta,
    contentHtml: processed.toString(),
  };
}
