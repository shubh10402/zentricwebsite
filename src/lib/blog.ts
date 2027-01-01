import { createImageUrlBuilder } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/react";
import { cache } from "react";

/**
 * The blog's posts, read from Sanity (the editor lives in /studio).
 * Both IDs are public. Only published posts can be read without a token.
 */
const PROJECT_ID = "6zpustzv";
const DATASET = "production";
const API_VERSION = "2025-02-19";
/** Tests point this at a local stand-in (tests/fake-sanity.mjs). */
const API_ORIGIN = process.env.SANITY_API_ORIGIN ?? `https://${PROJECT_ID}.apicdn.sanity.io`;

/** How old blog data may get, in seconds. Keep `revalidate` in the blog pages and sitemap the same. */
const REVALIDATE = 300;

type SanityImage = {
  asset?: { _ref: string };
  crop?: { top: number; bottom: number; left: number; right: number } | null;
  hotspot?: { x: number; y: number; width: number; height: number } | null;
  alt?: string | null;
};

/** Ready-made attributes for a plain <img>: Sanity's image CDN resizes and picks AVIF/WebP. */
export type Picture = { src: string; srcSet: string; width: number; height: number; alt: string };

export type PostSummary = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryOrder: number;
  publishedAt: string;
  updatedAt: string;
  minutes: number;
  cover: Picture | null;
};

export type BodyImage = SanityImage & { _type: "image"; _key: string; caption?: string };
export type CodeBlock = { _type: "codeBlock"; _key: string; label?: string; code: string };
export type PostBody = (PortableTextBlock | BodyImage | CodeBlock)[];

export type Post = PostSummary & {
  body: PostBody;
  seoTitle: string;
  seoDescription: string;
  /** 1200 x 630, for link previews. */
  shareImage: string | null;
};

type RawSummary = {
  slug: string;
  title: string;
  excerpt: string | null;
  category: { title: string; order: number | null } | null;
  publishedAt: string;
  _updatedAt: string;
  characters: number | null;
  cover: SanityImage | null;
};
type RawPost = RawSummary & { body: PostBody | null; seoTitle: string | null; seoDescription: string | null };

const SUMMARY_FIELDS = `
  "slug": slug.current, title, excerpt, publishedAt, _updatedAt,
  category->{title, order},
  "characters": length(pt::text(body)),
  cover{asset, crop, hotspot, alt}`;

const IS_POST = `_type == "post" && defined(slug.current) && defined(title) && defined(publishedAt)`;

/** Throws when Sanity can't be reached: the build stops, or the live site keeps its last good page. */
async function query<T>(groq: string, params: Record<string, string> = {}): Promise<T> {
  const search = new URLSearchParams({ query: groq });
  for (const [name, value] of Object.entries(params)) search.set(`$${name}`, JSON.stringify(value));
  const res = await fetch(`${API_ORIGIN}/v${API_VERSION}/data/query/${DATASET}?${search}`, {
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`Sanity answered ${res.status} for a blog query`);
  return ((await res.json()) as { result: T }).result;
}

const images = createImageUrlBuilder({ projectId: PROJECT_ID, dataset: DATASET });

/** Width and height after the editor's crop, read from the asset id ("image-<hash>-1600x900-jpg"). */
function croppedSize({ asset, crop }: SanityImage) {
  const size = asset?._ref.match(/-(\d+)x(\d+)-\w+$/);
  if (!size) return null;
  return {
    width: Math.round(Number(size[1]) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))),
    height: Math.round(Number(size[2]) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))),
  };
}

/** Without `ratio` (width / height) the picture keeps its own shape. */
export function picture(image: SanityImage | null | undefined, ratio?: number): Picture | null {
  const size = image && croppedSize(image);
  if (!image || !size) return null;
  const shape = ratio ?? size.width / size.height;
  const url = (w: number) => {
    const sized = images.image(image as { asset: { _ref: string } }).width(w).auto("format").quality(75);
    return (ratio ? sized.height(Math.round(w / ratio)).fit("crop") : sized.fit("max")).url();
  };
  const largest = Math.min(1600, size.width);
  const widths = [...[400, 640, 828, 1200].filter((w) => w < largest), largest];
  return {
    src: url(Math.min(828, largest)),
    srcSet: widths.map((w) => `${url(w)} ${w}w`).join(", "),
    width: largest,
    height: Math.round(largest / shape),
    alt: image.alt ?? "",
  };
}

/** About 200 words a minute, at six characters a word. */
const readingMinutes = (characters: number | null) => Math.max(1, Math.round((characters ?? 0) / 1200));

/** A post with a future date stays hidden until then. */
const isOut = (post: RawSummary) => new Date(post.publishedAt).getTime() <= Date.now();

function toSummary(raw: RawSummary): PostSummary {
  return {
    slug: raw.slug,
    title: raw.title,
    excerpt: raw.excerpt ?? "",
    category: raw.category?.title ?? "",
    categoryOrder: raw.category?.order ?? 100,
    publishedAt: raw.publishedAt,
    updatedAt: raw._updatedAt,
    minutes: readingMinutes(raw.characters),
    cover: picture(raw.cover, 16 / 9),
  };
}

/** Every published post, newest first. */
export const getPosts = cache(async (): Promise<PostSummary[]> => {
  const posts = await query<RawSummary[]>(`*[${IS_POST}] | order(publishedAt desc) {${SUMMARY_FIELDS}}`);
  return posts.filter(isOut).map(toSummary);
});

export const getPost = cache(async (slug: string): Promise<Post | null> => {
  const raw = await query<RawPost | null>(
    `*[${IS_POST} && slug.current == $slug][0] {${SUMMARY_FIELDS}, body, seoTitle, seoDescription}`,
    { slug },
  );
  if (!raw || !isOut(raw)) return null;
  const summary = toSummary(raw);
  return {
    ...summary,
    body: raw.body ?? [],
    seoTitle: raw.seoTitle || raw.title,
    seoDescription: raw.seoDescription || summary.excerpt,
    shareImage: raw.cover?.asset
      ? images.image(raw.cover as { asset: { _ref: string } }).width(1200).height(630).fit("crop").format("jpg").quality(80).url()
      : null,
  };
});

/** Up to three more posts to read: the same category first, then the newest. */
export function relatedPosts(posts: PostSummary[], current: PostSummary): PostSummary[] {
  const others = posts.filter((p) => p.slug !== current.slug);
  const same = others.filter((p) => p.category === current.category);
  return [...same, ...others.filter((p) => p.category !== current.category)].slice(0, 3);
}

/** "1 January 2027" on a post, "1 Jan 2027" on cards; in Indian time whatever the server's clock is set to. */
export const formatDate = (iso: string, month: "long" | "short" = "long") =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month, year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(iso));
