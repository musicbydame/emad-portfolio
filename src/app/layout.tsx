import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Big_Shoulders } from "next/font/google";
import { Footer } from "@/components/chrome";
import { site } from "@/content/site";
import "./globals.css";

// Big Shoulders was drawn for the City of Chicago; Atkinson Hyperlegible for the Braille Institute.
const bigShoulders = Big_Shoulders({ subsets: ["latin"], weight: "800", variable: "--font-big-shoulders" });
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-atkinson" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, software and music in Chicago`, template: `%s, ${site.name}` },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "./",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}. ${site.description}` }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bigShoulders.variable} ${atkinson.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-ink focus:px-4 focus:py-3 focus:text-wall">
          Skip to content
        </a>
        {children}
        <Footer />
      </body>
    </html>
  );
}
