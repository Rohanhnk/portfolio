import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blogs";
import "../../portfolio.css";

export function generateStaticParams() {
  return getAllBlogPosts().map(({ slug }) => ({ slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const body = post.content?.trim().replace(/^# [^\n]+\n*/, "");

  return (
    <main className="portfolio portfolio-article">
      <article className="portfolio-shell portfolio-section">
        <Link className="article-back" href="/#journal">Back to journal</Link>
        <p className="portfolio-label"><time dateTime={post.date}>{post.date}</time></p>
        <h1 className="journal-title">{post.title}</h1>
        <div className="article-body"><Markdown>{body}</Markdown></div>
      </article>
    </main>
  );
}
