import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

/* Only for the logo's extra-wide letters. */
const wordmark = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-wordmark" });

export const viewport: Viewport = { themeColor: "#ffffff" };

const title = "Huddle Merch | Coming soon";
const description =
  "Design, collect sizes, approve artwork and order custom merch for any group, all in one place. Huddle Merch is coming soon.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${sora.variable} ${wordmark.variable}`}>
      <body>{children}</body>
    </html>
  );
}
