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
  const slug = (await params).slug;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const posts = getAllPosts();
  const postIndex = posts.findIndex((item) => item.slug === slug);
  const newer = postIndex > 0 ? posts[postIndex - 1] : undefined;
  const older = postIndex >= 0 ? posts[postIndex + 1] : undefined;
  const html = await renderMarkdown(post.content);
  const isPoem = post.type === "şiir";

  return (
    <main className="post-page">
      <article className="post-article fade-up">
        <Link href="/" className="pill back-pill">← Tüm yazılar</Link>
        <header className="post-header">
          <p className="kicker">
            {formatDate(post.date)} · {post.readingMinutes} dakikalık okuma{post.type ? ` · ${post.type}` : ""}
          </p>
          <h1 className="display post-title">{post.title}</h1>
        </header>

        <div
          className={`prose ${isPoem ? "prose-poem" : ""}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      <nav className="post-neighbours" aria-label="Arşivde gezin">
        {newer ? (
          <Link href={`/posts/${newer.slug}/`} className="post-neighbour group">
            <span className="post-direction mono">← Daha yeni</span>
            <strong>{newer.title}</strong>
          </Link>
        ) : <span aria-hidden="true" />}
        {older ? (
          <Link href={`/posts/${older.slug}/`} className="post-neighbour next group">
            <span className="post-direction mono">Daha eski →</span>
            <strong>{older.title}</strong>
          </Link>
        ) : (
          <Link href="/" className="post-neighbour next group">
            <span className="post-direction mono">Arşiv →</span>
            <strong>Tüm yazılara dön</strong>
          </Link>
        )}
      </nav>
    </main>
  );
}
