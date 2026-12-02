"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Pill, Sparkles, Scissors, Leaf, Droplets, Baby, Activity, Stethoscope, ChevronRight } from "lucide-react";
import { createWhatsAppLink, WHATSAPP_MESSAGES } from "../data/constants";

const categories = [
  { 
    name: "Medicine", 
    icon: Pill, 
    itemCount: "Prescription & OTC"
  },
  { 
    name: "Cosmetics", 
    icon: Sparkles, 
    itemCount: "Skincare & Beauty"
  },
  { 
    name: "Surgical", 
    icon: Scissors, 
    itemCount: "Medical Supplies"
  },
  { 
    name: "Ayurvedic", 
    icon: Leaf, 
    itemCount: "Herbal & Natural"
  },
  { 
    name: "Personal Care", 
    icon: Droplets, 
    itemCount: "Daily Hygiene"
  },
  { 
    name: "Baby Care", 
    icon: Baby, 
    itemCount: "Gentle Essentials"
  },
  { 
    name: "Diabetes Care", 
    icon: Activity, 
    itemCount: "Monitors & Strips"
  },
  { 
    name: "Healthcare Devices", 
    icon: Stethoscope, 
    itemCount: "BP, Oximeters & Thermometers"
  },
];

export function Categories({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const handleCategoryClick = (categoryName: string) => {
    window.open(
      createWhatsAppLink(WHATSAPP_MESSAGES.category(categoryName)),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <section id="products" className="py-20 bg-[var(--color-background-alt)] border-t border-[var(--color-background-alt)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto mb-14 grid max-w-5xl items-center gap-8 md:grid-cols-2">
          <div className="text-center md:text-left">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
              Top Categories
            </div>
            <Heading className="mb-3 font-poppins text-3xl font-bold text-[var(--color-text-dark)] md:text-4xl">
              Shop by <span className="text-[var(--color-primary)]">Category</span>
            </Heading>
            <p className="text-base text-[var(--color-text-dark)]/70">
              Explore medicines, Ayurvedic products, baby care and cosmetics at our Sector 52 pharmacy near Chacha Chowk, Faridabad.
            </p>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-[var(--color-secondary)] shadow-sm">
            <Image
              src="/images/product-range.webp"
              alt="Illustrative stock photo of assorted medicine blister packs."
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <button
                  type="button"
                  onClick={() => handleCategoryClick(category.name)}
                  data-analytics-event="medicine_inquiry"
                  className="w-full text-left flex flex-col items-center sm:items-start p-5 sm:p-6 rounded-2xl border border-[var(--color-background-alt)] bg-[var(--color-background-main)] hover:shadow-lg hover:border-[var(--color-secondary)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group h-full relative overflow-hidden"
                >
                  {/* Category Icon Bubble */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center bg-[var(--color-secondary)] border border-[var(--color-secondary)] mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-[var(--color-primary)]" />
                  </div>

                  {/* Category Name & Tag */}
                  <h3 className="font-poppins font-semibold text-[var(--color-text-dark)] text-base sm:text-lg mb-1 group-hover:text-[var(--color-primary)] transition-colors text-center sm:text-left">
                    {category.name}
                  </h3>
                  
                  <p className="text-xs text-[var(--color-text-dark)]/60 mb-3 text-center sm:text-left hidden sm:block">
                    {category.itemCount}
                  </p>

                  {/* Action Link */}
                  <div className="mt-auto flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] group-hover:gap-1.5 transition-all">
                    <span>Inquire / Order</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
