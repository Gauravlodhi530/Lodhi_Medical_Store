import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";

export const COMMON_SEO_KEYWORDS = [
  // Brand Keywords
  "Lodhi Medical Store",
  "Lodhi Medical Store Faridabad",
  "Lodhi Medical",
  "Lodhi Store",
  "Medical Lodhi",
  "Lodhi Pharmacy",
  "Lodhi Chemist",
  "Lodhi Medicine Store",
  "Lodhi Medical Store Near Me",
  "Lodhi Medical Store Chacha Chowk",
  "Lodhi Medical Store Sanjay Enclave",
  "Lodhi Medical Store Contact Number",
  "Lodhi Medical Store Home Delivery",

  // High-Intent Local Keywords
  "Medical Near Me",
  "Medical Store Near Me",
  "Medicine Store Near Me",
  "Pharmacy Near Me",
  "Chemist Near Me",
  "Nearest Medical Store",
  "Nearest Pharmacy",
  "Best Medicine Store",
  "Best Medical Store",
  "Best Medical Store Near Me",
  "Best Pharmacy Near Me",
  "Best Chemist Near Me",
  "Medical Shop Near Me",
  "Medicine Shop Near Me",
  "Medical Store Open Now",
  "Pharmacy Open Now",
  "Affordable Medical Store Near Me",

  // Faridabad Location Keywords
  "Medical Store in Faridabad",
  "Best Medical Store in Faridabad",
  "Best Medicine Store in Faridabad",
  "Pharmacy in Faridabad",
  "Best Pharmacy in Faridabad",
  "Chemist in Faridabad",
  "Medicine Shop in Faridabad",
  "Medical Store in NIT Faridabad",
  "Pharmacy in NIT Faridabad",
  "Medical Store in Sector 52 Faridabad",
  "Pharmacy in Sector 52 Faridabad",
  "Medical Store in Parvatiya Colony",
  "Pharmacy in Parvatiya Colony",
  "Chemist in Parvatiya Colony",
  "Medical Store in Sanjay Enclave",
  "Pharmacy in Sanjay Enclave",
  "Chemist in Sanjay Enclave",

  // Chacha Chowk Keywords
  "Chacha Chowk Medical Store",
  "Chacha Chok Medical Store",
  "Medical Store Near Chacha Chowk",
  "Medical Store Near Chacha Chok",
  "Best Medical Store Chacha Chowk",
  "Pharmacy Near Chacha Chowk",
  "Chemist Near Chacha Chowk",
  "Medicine Store Near Chacha Chowk",
  "Medical Store Chacha Chowk Faridabad",
  "Medicine Delivery Chacha Chowk",

  // Nearby Landmark Keywords
  "Medical Store Near Dayal Hospital",
  "Near Dayal Hospital Medical Store",
  "Pharmacy Near Dayal Hospital",
  "Chemist Near Dayal Hospital",
  "Medicine Store Near Dayal Hospital",
  "Medical Store Near Dayal Hospital Faridabad",

  // Medicine Delivery Keywords
  "Medicine Home Delivery",
  "Medicine Home Delivery Near Me",
  "Medicine Home Delivery in Faridabad",
  "Online Medicine Delivery Faridabad",
  "Fast Medicine Delivery Near Me",
  "Local Medicine Delivery",
  "Medicine Delivery in Sanjay Enclave",
  "Medicine Delivery in Parvatiya Colony",
  "Medicine Delivery Sector 52 Faridabad",
  "Order Medicine Online Faridabad",
  "WhatsApp Medicine Order Faridabad",
  "Medical Store With Home Delivery",

  // Health Checkup Keywords
  "Sugar Test",
  "Suger Test",
  "Sugar Test Near Me",
  "Blood Sugar Test Near Me",
  "Blood Sugar Test in Faridabad",
  "Blood Sugar Test Near Chacha Chowk",
  "Blood Glucose Test Near Me",
  "Diabetes Checkup Near Me",
  "BP Check",
  "BP Check Near Me",
  "BP Checkup Near Me",
  "Blood Pressure Check Near Me",
  "Blood Pressure Test Faridabad",
  "Free BP Checkup in Faridabad",
  "Free BP Check Near Me",
  "Health Checkup Near Me",
  "Basic Health Checkup Faridabad",

  // Medicine and Product Keywords
  "Allopathic Medicine Store Near Me",
  "Ayurvedic Medicine Store Near Me",
  "Ayurvedic Medicine Store Faridabad",
  "Generic Medicine Store Near Me",
  "Prescription Medicine Store",
  "OTC Medicine Store Near Me",
  "Surgical Products Near Me",
  "Surgical Store in Faridabad",
  "Baby Care Products in Faridabad",
  "Baby Care Products Near Me",
  "Personal Care Products Near Me",
  "Healthcare Products Near Me",
  "Medical Equipment Store Near Me",
  "First Aid Products Near Me",
  "Diabetes Care Products Near Me",
  "Skin Care Products Medical Store",
  "Genuine Medicine Store Near Me",

  // Hindi and Hinglish Keywords
  "Dawai Ki Dukan",
  "Dawai Ki Dukan Near Me",
  "Dava Ki Dukan",
  "Dawai Near Me",
  "Dawai Hi Dawai",
  "Dawaiyan Hi Dawaiyan",
  "Daviaya Hi Davadiya",
  "Sasti Dawai Ki Dukan",
  "Lodhi Dawai Ki Dukan",
  "Chacha Chowk Dawai Ki Dukan",
  "Sugar Check Karne Ki Dukan",
  "BP Check Karne Ki Dukan",
  "Ghar Par Dawai Delivery",
  "Medical Ki Dukan Near Me",
  "दवाई की दुकान",
  "नजदीकी मेडिकल स्टोर",
  "लोधी मेडिकल स्टोर",
  "लोधी मेडिकल स्टोर फरीदाबाद",
  "चाचा चौक मेडिकल स्टोर",
  "दवाइयां ही दवाइयां",
  "शुगर जांच",
  "बीपी चेकअप",
  "दवाई की होम डिलीवरी",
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
