import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
});

const title = "Bayron Cruz | Finance and tech internships, summer 2027";

export const metadata: Metadata = {
  metadataBase: new URL("https://bayroncruz.vercel.app"),
  title,
  description: `${site.tagline} ${site.seeking}`,
  openGraph: {
    title,
    description: `${site.tagline} ${site.seeking}`,
    type: "website",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Bayron Cruz, CIS student at BMCC (CUNY). Building tools for money and school. Open to summer 2027 internships in finance and tech." }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}
        <Analytics />
      </body>
    </html>
  );
}
