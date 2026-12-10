import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://avinn.site/", changeFrequency: "weekly", priority: 1 },
    { url: "https://avinn.site/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://avinn.site/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  ];
}
