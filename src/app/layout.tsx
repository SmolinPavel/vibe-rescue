import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const title = `${site.name} | ${site.tagline}`;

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
  themeColor: "#fafaf8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={geist.variable}
      data-scroll-behavior="smooth"
    >
      <body className="font-sans text-body antialiased">
        {children}
      </body>
    </html>
  );
}
