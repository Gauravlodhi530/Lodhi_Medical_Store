import { Gallery } from "@/components/Gallery";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Lodhi Medical Store Gallery, Faridabad",
  description:
    "See a photograph of Lodhi Medical Store near Chacha Chowk, Faridabad alongside illustrative healthcare stock images.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <SiteShell>
      <Gallery headingLevel="h1" />
    </SiteShell>
  );
}
