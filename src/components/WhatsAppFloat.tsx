import WhatsAppIcon from "@/components/WhatsAppIcon";
import { SITE } from "@/lib/site";

/** Small floating WhatsApp button, phones only (hidden from 768px up). */
export default function WhatsAppFloat() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Zentric Technologies on WhatsApp"
      className="wa-float"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
