import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingControls } from "@/components/FloatingControls";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <Breadcrumbs />
      <main id="main-content" className="flex-grow" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <FloatingControls />
    </>
  );
}
