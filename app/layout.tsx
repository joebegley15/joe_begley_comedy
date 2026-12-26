import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Joe Begley | Stand-up comedian, Austin TX",
  description:
    "Joe Begley is a stand-up comedian based in Austin, Texas. Upcoming shows, videos, the T1K Podcast and Shangrila, and booking.",
  openGraph: {
    type: "website",
    title: "Joe Begley | Stand-up comedian",
    description: "Upcoming shows, videos, podcasts and booking for stand-up comedian Joe Begley.",
    images: [{ url: "/img/stage.jpg", width: 900, height: 1346 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#06171E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,400;0,500;0,600;1,400&family=Oswald:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
