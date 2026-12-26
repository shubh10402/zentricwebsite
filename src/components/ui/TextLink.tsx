import Link from "next/link";

type Props = { href: string; children: React.ReactNode };

/** A link inside running text: accent colour plus an underline, so it does not rely on colour alone. */
export default function TextLink({ href, children }: Props) {
  return (
    <Link href={href} className="text-acc underline underline-offset-4">
      {children}
    </Link>
  );
}
