"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { SITE_URL } from "@/data/site";

const routeLabels: Record<string, string> = {
  about: "About",
  services: "Services",
  categories: "Categories",
  "health-checkups": "Health Checkups",
  "home-delivery": "Home Delivery",
  gallery: "Gallery",
  contact: "Contact",
  "privacy-policy": "Privacy Policy",
  "return-policy": "Return Policy",
  "terms-and-conditions": "Terms & Conditions",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const { segments, breadcrumbItems, breadcrumbJsonLd } = useMemo(() => {
    const segments = pathname.split("/").filter(Boolean);
    const breadcrumbItems = [
      { name: "Home", item: SITE_URL },
      ...segments.map((segment, index) => ({
        name:
          routeLabels[segment] ??
          segment.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
        item: `${SITE_URL}/${segments.slice(0, index + 1).join("/")}`,
      })),
    ];
    const breadcrumbJsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.item,
      })),
    }).replace(/</g, "\\u003c");

    return { segments, breadcrumbItems, breadcrumbJsonLd };
  }, [pathname]);

  if (!segments.length) return null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: breadcrumbJsonLd,
        }}
      />
      <nav
        aria-label="Breadcrumb"
        className="container mx-auto px-4 pt-4 text-sm text-[var(--color-text-dark)]/65 sm:px-6 lg:px-8"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/"
              className="hover:text-[var(--color-primary)] hover:underline"
            >
              Home
            </Link>
          </li>
          {segments.map((segment, index) => {
            const href = `/${segments.slice(0, index + 1).join("/")}`;
            const label = breadcrumbItems[index + 1].name;
            const current = index === segments.length - 1;

            return (
              <li key={href} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {current ? (
                  <span aria-current="page">{label}</span>
                ) : (
                  <Link
                    href={href}
                    className="hover:text-[var(--color-primary)] hover:underline"
                  >
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
