import { Services } from "@/components/Services";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Pharmacy Services in Faridabad",
  description:
    "Explore medicine, Ayurvedic, baby care and personal care products at Lodhi Medical Store in Sector 52, Faridabad.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <SiteShell>
      <Services headingLevel="h1" />
    </SiteShell>
  );
}
