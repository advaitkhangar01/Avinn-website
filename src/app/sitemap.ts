import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://avinn.site/", changeFrequency: "weekly", priority: 1 },
    { url: "https://avinn.site/contact", changeFrequency: "monthly", priority: 0.7 },
    { url: "https://avinn.site/terms-and-conditions", changeFrequency: "monthly", priority: 0.4 },
    { url: "https://avinn.site/privacy-policy", changeFrequency: "monthly", priority: 0.4 },
    { url: "https://avinn.site/refund-policy", changeFrequency: "monthly", priority: 0.4 },
    { url: "https://avinn.site/delivery-policy", changeFrequency: "monthly", priority: 0.4 },
    { url: "https://avinn.site/grievance-redressal", changeFrequency: "monthly", priority: 0.4 },
  ];
}
