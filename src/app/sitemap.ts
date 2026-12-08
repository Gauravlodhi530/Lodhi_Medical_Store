import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL.replace(/\/+$/, "");

  const routes: {
    path: string;
    changeFrequency: NonNullable<
      MetadataRoute.Sitemap[number]["changeFrequency"]
    >;
    priority: number;
  }[] = [
    {
      path: "/",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      path: "/services",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      path: "/categories",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      path: "/health-checkups",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      path: "/home-delivery",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      path: "/contact",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/about",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/gallery",
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      path: "/privacy-policy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      path: "/return-policy",
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      path: "/terms-and-conditions",
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    changeFrequency,
    priority,
  }));
}