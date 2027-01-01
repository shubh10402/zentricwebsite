import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostBody from "@/components/blog/PostBody";
import PostCard from "@/components/blog/PostCard";
import JsonLd, { ORG_ID } from "@/components/JsonLd";
import CtaBand from "@/components/sections/CtaBand";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { formatDate, getPost, getPosts, relatedPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

/** Posts that exist at build time; newer ones are built on their first visit. */
export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      image: post.shareImage ? { url: post.shareImage, alt: post.cover?.alt || post.title } : undefined,
    },
  });
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const related = relatedPosts(await getPosts(), post);
  const { cover } = post;

  const postJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription,
    url: `${SITE.url}${path}`,
    mainEntityOfPage: `${SITE.url}${path}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "en-IN",
    ...(post.category ? { articleSection: post.category } : {}),
    ...(post.shareImage ? { image: post.shareImage } : {}),
    author: { "@type": "Organization", "@id": ORG_ID, name: SITE.name, url: SITE.url },
    publisher: { "@id": ORG_ID },
  };

  return (
    <>
      <JsonLd data={postJsonLd} />
      <article className="post">
        <header className="post-head">
          <Breadcrumbs
            items={[
              { name: "Blog", path: "/blog" },
              { name: post.title, path },
            ]}
          />
          <p className="post-meta">
            {post.category && <b>{post.category}</b>}
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span>{post.minutes} min read</span>
          </p>
          <h1>{post.title}</h1>
          <p className="lede">{post.excerpt}</p>
          <p className="post-by">By {SITE.name}</p>
        </header>
        {cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="post-cover"
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(max-width: 860px) 92vw, 780px"
            width={cover.width}
            height={cover.height}
            alt={cover.alt}
            fetchPriority="high"
          />
        )}
        <PostBody value={post.body} />
      </article>

      {related.length > 0 && (
        <section className="band pt-0!" aria-labelledby="h-more">
          <div className="wrap">
            <h2 id="h-more" className="mb-7">
              Keep reading
            </h2>
            <ul className="posts">
              {related.map((p) => (
                <li key={p.slug}>
                  <PostCard post={{ ...p, date: formatDate(p.publishedAt, "short") }} heading="h3" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
