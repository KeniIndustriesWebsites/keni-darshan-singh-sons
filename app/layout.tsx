import type { Metadata } from "next";
import { Nunito_Sans, Syne } from "next/font/google";
import { ScrollReveal } from "./components/ScrollReveal";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Darshan Singh and Sons | Die Cast and Forged Product Traders",
  description:
    "Darshan Singh and Sons is a Ludhiana-based trading company supplying die cast and forged products for industrial buyers.",
  icons: {
    icon: [{ url: "/darshansinghandsons.png", type: "image/png" }],
    shortcut: [{ url: "/darshansinghandsons.png", type: "image/png" }],
    apple: [{ url: "/darshansinghandsons.png", type: "image/png" }],
  },
  openGraph: {
    title: "Darshan Singh and Sons | Die Cast and Forged Product Traders",
    description:
      "Trading company supplying die cast and forged products for industrial buyers.",
    images: ["/darshansinghandsons.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Darshan Singh and Sons",
    description:
      "Die cast and forged product trading for industrial buyers.",
    images: ["/darshansinghandsons.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.variable} ${syne.variable}`}>
      <body className="site-root">
        <ScrollReveal />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
