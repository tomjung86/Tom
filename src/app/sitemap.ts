import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.tomschorel.com/",
    },
    {
      url: "https://www.tomschorel.com/story",
    },
  ];
}
