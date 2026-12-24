import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk } from "next/font/google";
import DevTools from "@/components/DevTools";
import JsonLd, { siteJsonLd } from "@/components/JsonLd";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ThemeTab from "@/components/layout/ThemeTab";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/layout/MotionProvider";
import ScriptsReady from "@/components/layout/ScriptsReady";
import Navbar from "@/components/layout/Navbar";
import { SITE } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const defaultTitle = "Website & App Development Company in Ahmedabad | Zentric";
const shareTitle = "Website & App Development Company in Ahmedabad | Zentric Technologies";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: defaultTitle,
    // Short suffix keeps every page title within 60 characters.
    template: `%s | ${SITE.shortName}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    title: shareTitle,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: SITE.description,
  },
  // Favicons come from app/favicon.ico, app/icon.png and app/apple-icon.png.
  // The share image comes from app/opengraph-image.tsx.
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F4" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0E12" },
  ],
  colorScheme: "light dark",
};

// Runs before the first paint: applies a remembered light/dark choice (no flash)
// and marks that scripts run (html.js), so entrance animations may start hidden.
// Failsafe: if the app's scripts fail to load, or haven't started after 4s,
// html.js comes off again so nothing stays hidden (ScriptsReady sets __ztReady).
const THEME_SCRIPT = `(function(){var d=document.documentElement;d.classList.add("js");function off(){if(!window.__ztReady)d.classList.remove("js")}setTimeout(off,4000);addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="SCRIPT"&&(t.src||"").indexOf("/_next/")>-1)off()},true);try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")d.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={hanken.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <JsonLd data={siteJsonLd()} />
        <MotionProvider>
          <Navbar />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </MotionProvider>
        <ThemeTab />
        <ScriptsReady />
        <WhatsAppFloat />
        <DevTools />
      </body>
    </html>
  );
}
