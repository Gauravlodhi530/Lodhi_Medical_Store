import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

const routes = [
  "/",
  "/about",
  "/services",
  "/categories",
  "/health-checkups",
  "/home-delivery",
  "/gallery",
  "/contact",
  "/privacy-policy",
  "/return-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
