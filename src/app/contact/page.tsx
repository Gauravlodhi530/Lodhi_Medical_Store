import { Contact } from "@/components/Contact";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Contact Lodhi Medical Store in Faridabad",
  description:
    "Find Lodhi Medical Store at Plot No. 1334, Sanjay Enclave, Sector 52, Faridabad. Call, WhatsApp or get directions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteShell>
      <Contact headingLevel="h1" />
    </SiteShell>
  );
}
