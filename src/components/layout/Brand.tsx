import Link from "next/link";

/**
 * The Zentric Technologies logo (ring mark + name, from the brand file),
 * drawn as a CSS mask so it takes the text colour in light and dark mode.
 */
export default function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand" aria-label="Zentric Technologies home" onClick={onClick}>
      <span className="brand-logo" aria-hidden="true" />
    </Link>
  );
}
