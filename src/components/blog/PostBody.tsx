import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Link from "next/link";
import { picture, type BodyImage, type CodeBlock, type PostBody as Body } from "@/lib/blog";
import { SITE } from "@/lib/site";

/** Links to this site stay in the tab; other sites open in a new one; unknown schemes become plain text. */
function BodyLink({ href = "", children }: { href?: string; children: React.ReactNode }) {
  const local = href.startsWith(`${SITE.url}/`) ? href.slice(SITE.url.length) : href;
  if (/^(\/(?!\/)|#)/.test(local)) return <Link href={local}>{children}</Link>;
  if (/^(mailto|tel):/i.test(href)) return <a href={href}>{children}</a>;
  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return <>{children}</>;
}

const components: PortableTextComponents = {
  marks: {
    link: ({ value, children }) => <BodyLink href={value?.href}>{children}</BodyLink>,
  },
  types: {
    image: ({ value }: { value: BodyImage }) => {
      const pic = picture(value);
      if (!pic) return null;
      return (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pic.src}
            srcSet={pic.srcSet}
            sizes="(max-width: 860px) 92vw, 780px"
            width={pic.width}
            height={pic.height}
            alt={pic.alt}
            loading="lazy"
            decoding="async"
          />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
    codeBlock: ({ value }: { value: CodeBlock }) => (
      <figure className="post-code">
        {value.label && <figcaption>{value.label}</figcaption>}
        {/* Focusable so long lines can be scrolled with the keyboard. */}
        <pre tabIndex={0}>
          <code>{value.code}</code>
        </pre>
      </figure>
    ),
  },
};

/** The article text, as written in Sanity. */
export default function PostBody({ value }: { value: Body }) {
  return (
    <div className="post-body">
      <PortableText value={value} components={components} />
    </div>
  );
}
