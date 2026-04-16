import type { Metadata } from "next";
import { Epilogue, Public_Sans } from "next/font/google";
import { ScrollReveal } from "./components/ScrollReveal";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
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
    <html lang="en" className={`${publicSans.variable} ${epilogue.variable}`}>
      <body className="site-root">
        <ScrollReveal />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
