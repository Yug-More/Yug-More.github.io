import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";
import "./motion.css";
import { MotionSystem } from "@/components/interactive/MotionSystem";
import { ThemeProvider } from "@/components/interactive/ThemeProvider";

const sans = localFont({
  src: "./fonts/schibsted.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "400 900",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yug-more.github.io";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Yug More",
    "Yug Amol More",
    "San José State University",
    "computer science",
    "software engineer",
    "artificial intelligence",
    "AI agents",
    "Parallel",
    "SafetyLens",
    "MemoryFence",
  ],
  ...(siteUrl
    ? {
        metadataBase: new URL(siteUrl),
        alternates: { canonical: "/" },
      }
    : {}),
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    ...(siteUrl
      ? {
          images: [
            {
              url: "/images/yug-professional.jpg",
              width: 1200,
              height: 1800,
              alt: "Portrait of Yug More",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: siteUrl ? "summary_large_image" : "summary",
    title: site.title,
    description: site.description,
    ...(siteUrl ? { images: ["/images/yug-professional.jpg"] } : {}),
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yug More",
  alternateName: "Yug Amol More",
  email: site.email,
  jobTitle: "Computer Science Student & Software Engineer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: site.school,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "San José",
    addressRegion: "CA",
    addressCountry: "US",
  },
  sameAs: [site.github, site.linkedin],
  knowsAbout: [
    "Software engineering",
    "Artificial intelligence",
    "Machine learning",
    "Agent security & provenance",
    "Full-stack development",
  ],
};

const themeInitScript = `(function(){try{var k="yug-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme="light";}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <ThemeProvider>
          <MotionSystem />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
