import type { Metadata, Viewport } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import ScrollProgress from "@/components/ui/ScrollProgress";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://kodelocktech.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kodelock Technologies — Connecting Talent with Opportunity",
    template: "%s · Kodelock Technologies",
  },
  description:
    "Kodelock Technologies is an IT talent placement & recruitment firm connecting top talent with leading U.S. companies. Your career, our commitment — helping businesses hire smarter and professionals grow faster.",
  keywords: [
    "IT recruitment",
    "tech talent placement",
    "US tech jobs",
    "career coaching",
    "résumé refinement",
    "interview preparation",
    "hiring solutions",
    "Kodelock Technologies",
  ],
  authors: [{ name: "Kodelock Technologies" }],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Kodelock Technologies — Connecting Talent with Opportunity",
    description:
      "Connecting top talent with leading U.S. companies. Your Career. Our Commitment.",
    siteName: "Kodelock Technologies",
    images: [{ url: "/logo-dark.png", width: 1200, height: 630, alt: "Kodelock Technologies" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodelock Technologies — Connecting Talent with Opportunity",
    description:
      "Connecting top talent with leading U.S. companies. Your Career. Our Commitment.",
    images: ["/logo-dark.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F8F5F1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${jetbrains.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
