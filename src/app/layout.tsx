import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
  { default: "Zentric Technologies | Web & Mobile Development | Digital Marketing Services",
    template: "%s | Zentric Technologies",
  },
  metadataBase: new URL("https://zentrictechnologies.com"),
  description: "Website Development & Mobile App Development | Digital Marketing Services",
  keywords:[
    "Website Development",
    "Mobile App Development",
    "Digital Marketing",
    "SEO",
    "App Development",
    "Web Development",
    "Zentric Technologies",
    "Marketing Agency",
  ],
  authors: [{ name: "Zentric Technologies" }],
  creator: "Zentric Technologies",
  publisher: "Zentric Technologies",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://zentrictechnologies.com",
    siteName: "Zentric Technologies",
    images: [
      { url: "/images/brand/Tabicon.svg", width: 1200, height: 630, alt: "Zentric Technologies" },
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Zentric Technologies",
    description: "Website Development & Mobile App Development | Digital Marketing Services",
    images: ["/images/brand/Tabicon.svg"],
    
  },
  icons: {
    icon: [{ url: "/images/brand/Tabicon.svg", type: "image/svg+xml", sizes: "any" }],
    shortcut: "/images/brand/Tabicon.svg",
    apple: "/images/brand/Tabicon.svg",
  },
  
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-white text-black">
        <NextTopLoader
          color="#2563eb"
          height={3}
          showSpinner={false}
          shadow="0 0 10px #2563eb,0 0 5px #2563eb"
        />
        {children}
      </body>
    </html>
  );
}
