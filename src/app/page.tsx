import dynamic from "next/dynamic";
import { Hero } from "@/components/Hero";
import { SiteShell } from "@/components/SiteShell";
import { createPageMetadata } from "@/data/seo";

const Services = dynamic(() =>
  import("@/components/Services").then((module) => module.Services),
);
const HealthCheck = dynamic(() =>
  import("@/components/HealthCheck").then((module) => module.HealthCheck),
);
const Categories = dynamic(() =>
  import("@/components/Categories").then((module) => module.Categories),
);
const DiscountBanner = dynamic(() =>
  import("@/components/DiscountBanner").then((module) => module.DiscountBanner),
);
const Gallery = dynamic(() =>
  import("@/components/Gallery").then((module) => module.Gallery),
);
const CustomerGuide = dynamic(() =>
  import("@/components/CustomerGuide").then((module) => module.CustomerGuide),
);
const WhyChooseUs = dynamic(() =>
  import("@/components/WhyChooseUs").then((module) => module.WhyChooseUs),
);
const FAQ = dynamic(() =>
  import("@/components/FAQ").then((module) => module.FAQ),
);
const Contact = dynamic(() =>
  import("@/components/Contact").then((module) => module.Contact),
);

export const metadata = createPageMetadata({
  title: "Lodhi Medical Store | Pharmacy in Sector 52, Faridabad",
  description:
    "Visit Lodhi Medical Store near Chacha Chowk, Faridabad for medicines, cosmetics, Ayurvedic products, baby care, health checks and delivery enquiries.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <SiteShell>
        <Hero />
        <Services />
        <HealthCheck />
        <Categories />
        <DiscountBanner />
        <Gallery preview />
        <WhyChooseUs />
        <CustomerGuide />
        <FAQ />
        <Contact />
    </SiteShell>
  );
}
