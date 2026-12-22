import type { Metadata, Viewport } from "next";
import { Amiri, Pinyon_Script, Cormorant_Garamond } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { PetalsBackground } from "@/components/wedding/PetalsBackground";
import "./globals.css";

// Three fonts only: a script for names, a serif for text, Amiri for Arabic.
const script = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-soft-serif",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

// An absolute URL is required for the WhatsApp / social preview image.
// Order: NEXT_PUBLIC_SITE_URL, Render, Vercel, then the live address below.
const LIVE_URL = "https://wedding-invitation-0p42.onrender.com";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : LIVE_URL);

const previewTitle = "Ali Jawad & Saniya Fatema - Wedding Invitation";
const previewDescription =
  "Nikah · Najaf-e-Ashraf · 10 January 2027. You are warmly invited to celebrate with us.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: previewTitle,
  description: previewDescription,
  icons: {
    icon: "/images/favicon.jpg",
    apple: "/images/favicon.jpg",
  },
  openGraph: {
    title: previewTitle,
    description: previewDescription,
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ali Jawad & Saniya Fatema - Nikah invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: previewTitle,
    description: previewDescription,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FFF9F1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${script.variable} ${serif.variable} ${amiri.variable} font-serif antialiased bg-wedding-ivory text-wedding-ink`}
      >
        <PetalsBackground />
        <div className="relative z-10">{children}</div>
        <Analytics />
      </body>
    </html>
  );
}
