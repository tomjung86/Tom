import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tomschorel.com"),
  title: {
    default: "Tom Schorel | Entrepreneur, Commercial Strategy & Partnerships",
    template: "%s | Tom Schorel",
  },
  description:
    "Explore Tom Schorel's professional journey across Europe, Asia and Australia, spanning entrepreneurship, commercial strategy, partnerships and product innovation.",
  applicationName: "Tom Schorel",
  authors: [{ name: "Tom Schorel" }],
  creator: "Tom Schorel",
  publisher: "Tom Schorel",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: "Tom Schorel",
    title: "Tom Schorel | Entrepreneur, Commercial Strategy & Partnerships",
    description:
      "A personal journey through entrepreneurship, commercial strategy, partnerships and product innovation across Europe, Asia and Australia.",
    images: [
      {
        url: "/img/landing/tom_big.jpg",
        alt: "Tom Schorel",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Tom Schorel",
    description:
      "Entrepreneurship, commercial strategy, partnerships and product innovation.",
    images: ["/img/landing/tom_big.jpg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.tomschorel.com/#person",
      name: "Tom Schorel",
      alternateName: "Tom Jung Schorel",
      url: "https://www.tomschorel.com/",
      image: "https://www.tomschorel.com/img/landing/tom_big.jpg",
      description:
        "Entrepreneur and commercial partnerships professional based in Melbourne, Australia, with international experience across Europe, Asia and Australia.",
      sameAs: [
        "https://www.linkedin.com/in/tomschorel/",
      ],
      knowsAbout: [
        "Entrepreneurship",
        "Commercial Strategy",
        "Strategic Partnerships",
        "Business Development",
        "Product Innovation",
        "Business Operations",
        "Automotive Industry",
        "Technology",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.tomschorel.com/#website",
      url: "https://www.tomschorel.com/",
      name: "Tom Schorel",
      inLanguage: "en-AU",
      publisher: {
        "@id": "https://www.tomschorel.com/#person",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
