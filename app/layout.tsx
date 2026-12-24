import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const title = "Bayron Cruz | Open to summer 2027 internships";

export const metadata: Metadata = {
  metadataBase: new URL("https://bayroncruz.vercel.app"),
  title,
  description: `${site.pitch} ${site.seeking}`,
  openGraph: {
    title,
    description: `${site.pitch} ${site.seeking}`,
    type: "website",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}. ${site.pitch} Open to summer 2027 internships.` }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}
        <Analytics />
      </body>
    </html>
  );
}
