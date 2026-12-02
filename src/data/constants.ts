
import { Pill, Syringe, Leaf, Sparkles, Baby, Droplets, Scissors, Dumbbell, Truck } from "lucide-react";
import { GOOGLE_MAPS_URL, formatPhoneNumber } from "@/data/site";

// src/data/constants.ts
export const links = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Checkups", href: "/health-checkups" },
  { name: "Delivery", href: "/home-delivery" },
  { name: "Contact", href: "/contact" },
];

// Contact constants
export const CONTACT_NUMBER = "919716645032"; // country code included
export const PHONE_LINK = `tel:+${CONTACT_NUMBER}`;
export const PHONE_DISPLAY = formatPhoneNumber(CONTACT_NUMBER);
export const DIRECTIONS_LINK = GOOGLE_MAPS_URL;
export const createWhatsAppLink = (message: string) =>
  `https://wa.me/${CONTACT_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_MESSAGES = {
  order:
    "Hello, I would like to place an order. Please help me check product availability and delivery options.",
  contact:
    "Hello, I have a question about your products or services. Please assist me.",
  healthCheck:
    "Hello, I would like to book a health checkup. Please let me know the available services and timings.",
  productAvailability: (product: string) =>
    `Hello, do you have ${product} in stock? Please share its price and availability.`,
  category: (category: string) =>
    `Hello, I am interested in products from your ${category} category. Please share availability and prices.`,
  service: (service: string) =>
    `Hello, I would like to inquire about your ${service} service. Please share availability and details.`,
};

export const services = [
  {
    icon: Pill,
    title: "Prescription Medicines",
    description: "Ask the store about current prescription medicine availability.",
    color: "text-[var(--color-text-accent)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-text-accent)]",
  },
  {
    icon: Syringe,
    title: "OTC Medicines",
    description: "Explore over-the-counter options and confirm current stock.",
    color: "text-[var(--color-secondary)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-secondary)]",
  },
  {
    icon: Leaf,
    title: "Ayurvedic Products",
    description: "Ask about available Ayurvedic and herbal products.",
    color: "text-[var(--color-status-success)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-status-success)]",
  },
  {
    icon: Sparkles,
    title: "Cosmetics",
    description: "Ask about currently available skincare and personal care products.",
    color: "text-[var(--color-text-accent)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-text-accent)]",
  },
  {
    icon: Baby,
    title: "Baby Care",
    description: "Check with the store about currently available baby care products.",
    color: "text-[var(--color-secondary)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-secondary)]",
  },
  {
    icon: Droplets,
    title: "Personal Care",
    description: "Ask about personal care and daily hygiene essentials.",
    color: "text-[var(--color-status-success)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-status-success)]",
  },
  {
    icon: Scissors,
    title: "Surgical Items",
    description: "Contact the store to confirm available medical supplies.",
    color: "text-[var(--color-status-error)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-status-error)]",
  },
  {
    icon: Dumbbell,
    title: "Health Supplements",
    description: "Ask about the current selection of health supplements.",
    color: "text-[var(--color-offer-amber)]",
    bgColor: "bg-[var(--color-background-alt)]",
    hoverBorder: "hover:border-[var(--color-offer-amber)]",
  },
  {
    icon: Truck,
    title: "Home Delivery",
    description: "Confirm delivery coverage and timing directly with the store.",
    color: "text-brand-blue",
    bgColor: "bg-brand-blue/10",
    hoverBorder: "hover:border-brand-blue",
  },
];
