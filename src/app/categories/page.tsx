import { Categories } from "@/components/Categories";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Medicine, Baby Care and Cosmetics in Faridabad",
  description:
    "Ask about medicines, Ayurvedic products, baby care, cosmetics and healthcare essentials at Lodhi Medical Store, Sector 52.",
  path: "/categories",
});

export default function CategoriesPage() {
  return (
    <SiteShell>
      <Categories headingLevel="h1" />
    </SiteShell>
  );
}
