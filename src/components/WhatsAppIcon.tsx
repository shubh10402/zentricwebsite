import { SiWhatsapp } from "react-icons/si";

/** The WhatsApp logo (Simple Icons, via react-icons). `wa-glyph` lets dark grounds thicken its ring. */
export default function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return <SiWhatsapp aria-hidden="true" focusable="false" className={`wa-glyph ${className}`.trim()} />;
}
