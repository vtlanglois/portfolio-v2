import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://www.vtlanglois.dev/",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://www.vtlanglois.dev/projects",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.vtlanglois.dev/projects/flock-of-cats",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.vtlanglois.dev/projects/cordiall",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.vtlanglois.dev/projects/98css",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.vtlanglois.dev/projects/portfolio",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.vtlanglois.dev/projects/portfolio/theming",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.vtlanglois.dev/projects/portfolio/agents",
      // lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.vtlanglois.dev/themes",
      // lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
