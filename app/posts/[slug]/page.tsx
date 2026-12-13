import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllPosts, getPostBySlug, renderMarkdown, formatDate, excerpt } from "@/lib/posts";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = getPostBySlug((await params).slug);
  if (!post) return {};
  return {
    title: `${post.title}: Padrosum`,
    description: excerpt(post),
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = getPostBySlug((await params).slug);
  if (!post) notFound();

  const html = await renderMarkdown(post.content);
  const isPoem = post.type === "şiir";

  return (
    <>
      <article className="fade-up mt-14">
        <header className="mb-10">
          <p className="kicker">
            {formatDate(post.date)}, {post.readingMinutes} dakikalık okuma{post.type ? `, ${post.type}` : ""}
          </p>
          <h1 className="display text-balance text-[clamp(2.2rem,6vw,3.4rem)] text-text">{post.title}</h1>
        </header>

        <div
          className={`prose ${isPoem ? "prose-poem" : ""}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      <nav className="mt-16">
        <Link
          href="/"
          className="pill"
        >
          ← Tüm yazılar
        </Link>
      </nav>
    </>
  );
}
