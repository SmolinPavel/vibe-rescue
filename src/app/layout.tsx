import type { Metadata, Viewport } from "next";
import { Besley, Onest } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const besley = Besley({ subsets: ["latin"], variable: "--font-besley" });
const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });

const title = `${site.name} | ${site.tagline.join(" ")}`;

export const metadata: Metadata = {
  title,
  description: site.description,
  authors: [{ name: site.owner.name, url: site.owner.website }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  // Absolute URLs are only emitted once a real domain is configured.
  ...(site.url && {
    metadataBase: new URL(site.url),
    alternates: { canonical: "/" },
  }),
};

export const viewport: Viewport = {
  themeColor: "#f5cf66",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${besley.variable} ${onest.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans text-[1.0625rem] leading-relaxed antialiased">
        {children}
      </body>
    </html>
  );
}
