import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Raised spot UV varnish for the web. Text and buttons that catch the light as you move. One React component, no dependencies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Gloss: spot UV varnish for React",
  description,
  openGraph: {
    title: "Gloss",
    description,
    url: SITE_URL,
    siteName: "Gloss",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Gloss", description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
