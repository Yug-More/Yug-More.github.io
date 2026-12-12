import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const sans = Outfit({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yug-more.github.io"),
  title: {
    default: "Yug Amol More",
    template: "%s · Yug Amol More",
  },
  description:
    "Computer science student at San José State University working on agent memory, machine learning evaluation, teaching, and software built with other people.",
  openGraph: {
    title: "Yug Amol More",
    description:
      "Computer science at San José State University. Research, products, teaching, and a photographic journal.",
    url: "https://yug-more.github.io/",
    images: [{ url: "/portrait/yug-professional.jpg", width: 1200, height: 1800, alt: "Portrait of Yug Amol More" }],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Yug Amol More",
    url: "https://yug-more.github.io/",
    email: "yugmore20@gmail.com",
    sameAs: ["https://github.com/Yug-More", "https://www.linkedin.com/in/yugmore13"],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "San José State University",
    },
  };

  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
