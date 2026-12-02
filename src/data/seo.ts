import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";

export const COMMON_SEO_KEYWORDS = [
  "Lodhi Medical Store Faridabad",
  "Medical Store in Faridabad",
  "Medical Store Near Chacha Chowk",
  "Pharmacy in Sanjay Enclave",
  "Pharmacy in Sector 52 Faridabad",
  "Medical Store in Parvatiya Colony",
  "Medicine Home Delivery in Faridabad",
  "Chemist Near Chacha Chowk",
  "Ayurvedic Medicine Store Faridabad",
  "Baby Care Products in Faridabad",
  "Blood Sugar Test Near Chacha Chowk",
  "Free BP Checkup in Faridabad",
];

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  keywords,
}: PageMetadata): Metadata {
  const canonical = path === "/" ? "/" : path;
  const allKeywords = Array.from(
    new Set([...COMMON_SEO_KEYWORDS, ...(keywords ?? [])]),
  );

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: allKeywords,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${canonical}`,
      siteName: "Lodhi Medical Store",
      images: [
        {
          url: "/lodhi-medical-store-faridabad.webp",
          width: 1672,
          height: 508,
          alt: "Lodhi Medical Store storefront in Sanjay Enclave, Faridabad",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/lodhi-medical-store-faridabad.webp"],
    },
  };
}
