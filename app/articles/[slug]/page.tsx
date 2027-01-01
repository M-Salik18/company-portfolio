import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { BLOG_POSTS } from "@/lib/blog";
import { articleJsonLd, buildPageMetadata } from "@/lib/seo";

function getArticle(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function generateStaticParams() {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return buildPageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    keywords: article.keywords,
    type: "article",
    publishedTime: article.publishedAt,
  });
}

export default async function ArticlePage({
  params,
}: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const articleSchema = articleJsonLd({
    headline: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    datePublished: article.publishedAt,
    category: article.category,
    keywords: article.keywords,
  });

  return (
    <div className="min-h-screen bg-[#1B1C1E] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <main id="main-content" className="mx-auto max-w-[900px] px-5 pb-24 pt-36 sm:px-8">
        <Link href="/about" className="text-sm text-[#FFE3A0] hover:text-white">
          About Xyron
        </Link>
        <article className="mt-8">
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#F5C64F]">
            {article.category} · {article.readingTime} · {article.publishedAt}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
            {article.title}
          </h1>
          <p className="body-copy mt-5 text-lg leading-relaxed">{article.description}</p>
          <div className="mt-12 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="body-copy mt-4 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}