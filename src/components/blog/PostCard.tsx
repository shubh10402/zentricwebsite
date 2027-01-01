import Link from "next/link";
import type { Picture } from "@/lib/blog";

/** What a card shows. Plain data, so the filter on /blog can run in the browser. */
export type PostCardData = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date for <time>, and the same date as readers see it. */
  publishedAt: string;
  date: string;
  minutes: number;
  cover: Picture | null;
};

type Props = {
  post: PostCardData;
  /** In view as the page opens: its picture loads at once. */
  eager?: boolean;
  heading?: "h2" | "h3";
};

/** One post in a list. The title's link covers the whole card. */
export default function PostCard({ post, eager, heading: Heading = "h2" }: Props) {
  const { cover } = post;
  return (
    <article className="post-card">
      <div className="post-pic">
        {cover && (
          // Sanity's image CDN already resizes and converts, so next/image would only add a second pass.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover.src}
            srcSet={cover.srcSet}
            sizes="(max-width: 600px) 92vw, (max-width: 900px) 46vw, 400px"
            width={cover.width}
            height={cover.height}
            alt=""
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        )}
      </div>
      <div className="post-txt">
        <p className="post-meta">
          {post.category && <b>{post.category}</b>}
          <time dateTime={post.publishedAt}>{post.date}</time>
          <span>{post.minutes} min read</span>
        </p>
        <Heading>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </Heading>
        <p className="post-sum">{post.excerpt}</p>
      </div>
    </article>
  );
}
