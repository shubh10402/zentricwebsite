import { FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

/** Social logos from react-icons (Font Awesome; lucide has no brand icons). Decorative: the link carries the name. */
type Props = { className?: string };

export function LinkedInIcon({ className = "h-5 w-5" }: Props) {
  return <FaLinkedin aria-hidden="true" focusable="false" className={className} />;
}

export function InstagramIcon({ className = "h-5 w-5" }: Props) {
  return <FaInstagram aria-hidden="true" focusable="false" className={className} />;
}

export function XIcon({ className = "h-5 w-5" }: Props) {
  return <FaXTwitter aria-hidden="true" focusable="false" className={className} />;
}
