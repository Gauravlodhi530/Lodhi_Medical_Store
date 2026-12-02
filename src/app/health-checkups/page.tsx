import { HealthCheck } from "@/components/HealthCheck";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

export const metadata = createPageMetadata({
  title: "Blood Sugar and BP Checks Near Chacha Chowk",
  description:
    "Ask Lodhi Medical Store in Sector 52, Faridabad about current blood sugar, blood pressure and weight check availability and fees.",
  path: "/health-checkups",
});

export default function HealthCheckupsPage() {
  return (
    <SiteShell>
      <HealthCheck headingLevel="h1" />
    </SiteShell>
  );
}
