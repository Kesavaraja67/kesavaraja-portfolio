import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Barlow_Condensed, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/content/site";
import { Z_INDEX } from "@/lib/constants";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  variable: "--font-barlow-condensed",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: "%s | Kesavaraja M",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hasResumePdf = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));
  const resumeHref = hasResumePdf ? "/resume.pdf" : "/resume";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteUrl,
    jobTitle: siteConfig.role,
    sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "SRM Institute of Science and Technology, Tiruchirappalli",
    },
  };

  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-[100dvh] bg-[var(--bg)] text-[var(--ink)] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main-content"
          style={{ zIndex: Z_INDEX.skipLink }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:rounded-[10px] focus:bg-[var(--accent)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)] focus:outline-none"
        >
          Skip to content
        </a>

        <div
          aria-hidden="true"
          style={{ zIndex: Z_INDEX.grainOverlay }}
          className="grain-overlay pointer-events-none fixed inset-0"
        />

        <SmoothScroll>
          <Nav resumeHref={resumeHref} resumeDownload={hasResumePdf} />
          {children}
          <Footer resumeHref={resumeHref} resumeDownload={hasResumePdf} />
        </SmoothScroll>
      </body>
    </html>
  );
}
