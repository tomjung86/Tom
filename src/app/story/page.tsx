import type { Metadata } from "next";
import StoryMode from "@/components/story/StoryMode";

export const metadata: Metadata = {
  title: "Professional Journey",
  description:
    "Explore Tom Schorel's professional journey through entrepreneurship, automotive commerce, education technology, healthcare innovation and mobility partnerships.",
  alternates: {
    canonical: "/story",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Tom Schorel",
    title: "Professional Journey | Tom Schorel",
    description:
      "An interactive journey through twenty years of entrepreneurship, innovation and commercial experience.",
    url: "/story",
    images: [
      {
        url: "/img/landing/tom_big.jpg",
        alt: "Tom Schorel",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Professional Journey | Tom Schorel",
    description:
      "An interactive journey through entrepreneurship, innovation and commercial experience.",
    images: ["/img/landing/tom_big.jpg"],
  },
};

export default function StoryPage() {
  return <StoryMode />;
}
