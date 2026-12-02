import type { Metadata } from "next";
import { Poppins, Inter, Geist } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@/components/Analytics";
import { BUSINESS_HOURS, BUSINESS_NAME, SITE_URL, GOOGLE_MAPS_URL, STREET_ADDRESS, formatPhoneNumber } from "@/data/site";
import { COMMON_SEO_KEYWORDS } from "@/data/seo";
import { CONTACT_NUMBER } from "@/data/constants";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lodhi Medical Store | Pharmacy in Sector 52, Faridabad",
    template: "%s | Lodhi Medical Store",
  },
  description:
    "Visit Lodhi Medical Store near Chacha Chowk, Faridabad for medicines, cosmetics, Ayurvedic products, baby care, health checks and delivery enquiries.",
  keywords: COMMON_SEO_KEYWORDS,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lodhi Medical Store | Pharmacy in Sector 52, Faridabad",
    description:
      "Visit Lodhi Medical Store near Chacha Chowk, Faridabad for medicines, cosmetics, Ayurvedic products, baby care, health checks and delivery enquiries.",
    url: SITE_URL,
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
    title: "Lodhi Medical Store | Pharmacy in Sector 52, Faridabad",
    description:
      "Medicines, healthcare products and local delivery enquiries near Chacha Chowk, Faridabad.",
    images: ["/lodhi-medical-store-faridabad.webp"],
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("scroll-smooth", "font-sans", geist.variable)} suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${inter.variable} font-sans antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["Pharmacy", "LocalBusiness"],
              name: BUSINESS_NAME,
              url: SITE_URL,
              image: `${SITE_URL}/lodhi-medical-store-faridabad.webp`,
              telephone: formatPhoneNumber(CONTACT_NUMBER),
              address: {
                "@type": "PostalAddress",
                streetAddress: STREET_ADDRESS,
                addressLocality: "Faridabad",
                addressRegion: "Haryana",
                postalCode: "121005",
                addressCountry: "IN",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: BUSINESS_HOURS.opens,
                  closes: BUSINESS_HOURS.closes,
                },
              ],
              hasMap: GOOGLE_MAPS_URL,
            }).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-md bg-[var(--color-background-main)] px-4 py-2 text-[var(--color-text-dark)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Analytics />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

