import type { Metadata } from "next";
import PostList from "@/components/blog/PostList";
import type { PostCardData } from "@/components/blog/PostCard";
import PageHero from "@/components/hero/PageHero";
import JsonLd from "@/components/JsonLd";
import CtaBand from "@/components/sections/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { formatDate, getPosts } from "@/lib/blog";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

/** New posts appear within about five minutes of publishing, without a redeploy. */
export const revalidate = 300;

const description =
  "Plain-language guides from Zentric Technologies on websites, mobile apps, SEO and growing a business online.";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPosts();
  return pageMetadata({
    title: "Blog: Websites, Apps & SEO Guides",
    description,
    path: "/blog",
    // An empty blog has nothing for Google yet.
    noindex: posts.length === 0,
  });
}

export default async function BlogPage() {
  const posts = await getPosts();
  const cards: PostCardData[] = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    publishedAt: p.publishedAt,
    date: formatDate(p.publishedAt, "short"),
    minutes: p.minutes,
    cover: p.cover,
  }));
  const categories = [
    ...new Set(
      posts
        .filter((p) => p.category)
        .sort((a, b) => a.categoryOrder - b.categoryOrder || a.category.localeCompare(b.category))
        .map((p) => p.category),
    ),
  ];

  return (
    <>
      <JsonLd data={webPageJsonLd("CollectionPage", "Zentric Technologies blog", "/blog", description)} />
      <PageHero
        breadcrumbs={[{ name: "Blog", path: "/blog" }]}
        title="Blog"
        lede="Plain-language guides on websites, mobile apps, SEO and growing a business online."
      />
      <section className="band pt-0!" aria-label="Posts">
        <div className="wrap">
          {cards.length > 0 ? (
            <PostList posts={cards} categories={categories} />
          ) : (
            <div className="tile post-none">
              <h2>First posts coming soon</h2>
              <p>We are writing them now. Until then, see what we can build for you.</p>
              <ButtonLink href="/services" arrow>
                See our services
              </ButtonLink>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
