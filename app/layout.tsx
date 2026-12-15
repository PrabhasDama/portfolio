import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Archivo, Spline_Sans_Mono } from "next/font/google";
import { SiteHeader } from "@/components/navigation/site-header";
import { profile } from "@/data/profile";
import { siteUrl, absoluteUrl } from "@/lib/site";
import "./globals.css";

// Archivo's width axis carries the display type: the name settles into its width on load.
const sans = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
});
// Monospace is reserved for real program output inside the live demos.
const mono = Spline_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: absoluteUrl("/") },
  robots: { index: Boolean(profile.domain), follow: Boolean(profile.domain) },
  title: {
    default: "Prabhas Dama",
    template: "%s — Prabhas Dama",
  },
  description: profile.description,
  authors: [{ name: profile.name }],
  openGraph: {
    title: "Prabhas Dama",
    description: profile.description,
    type: "website",
    locale: "en_US",
    siteName: "Prabhas Dama",
  },
  twitter: {
    card: "summary",
    title: "Prabhas Dama",
    description: profile.description,
  },
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = {
  themeColor: "#f1f2f3",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
