import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PHONE_LINK, PHONE_DISPLAY } from "../data/constants";
import { BUSINESS_ADDRESS } from "../data/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Home Delivery", href: "/home-delivery" },
  { label: "Health Checkups", href: "/health-checkups" },
  { label: "Categories", href: "/categories" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  "Prescription Medicines",
  "OTC Products",
  "Ayurvedic",
  "Baby Care",
  "Surgical Items",
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#ffc928]/30 bg-[#111827] py-16 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div className="space-y-5">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-sm">
                <Image
                  src="/lodhi-medical-store-logo.webp"
                  alt=""
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-poppins text-xl font-bold tracking-tight">
                Lodhi <span className="text-[#ffc928]">Medical</span> Store
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-white/75">
              Your neighborhood medical store for medicines, healthcare
              products, and basic health checkups.
            </p>
            <p className="text-xs text-white/80">
              Pharmacy &amp; healthcare essentials
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="mb-5 font-poppins text-base font-semibold tracking-wide">
              Quick Links
            </h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#ffc928]"
                  >
                    <span className="text-[#ffc928]" aria-hidden="true">
                      ›
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services">
            <h2 className="mb-5 font-poppins text-base font-semibold tracking-wide">
              Our Services
            </h2>
            <ul className="space-y-3">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    href="/categories"
                    className="group flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#ffc928]"
                  >
                    <span className="text-[#ffc928]" aria-hidden="true">
                      ›
                    </span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 font-poppins text-base font-semibold tracking-wide">
              Contact Us
            </h2>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-[#ffc928]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  {BUSINESS_ADDRESS}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#ffc928]"
                  aria-hidden="true"
                />
                <a
                  href={PHONE_LINK}
                  className="font-medium transition-colors hover:text-[#ffc928]"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#ffc928]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@lodhimedical.com"
                  className="transition-colors hover:text-[#ffc928]"
                >
                  info@lodhimedical.com
                </a>
              </li>
              <li className="flex items-center gap-3 pt-1">
                <Clock
                  className="h-4 w-4 shrink-0 text-[#ffc928]"
                  aria-hidden="true"
                />
                <span>Open Daily: 8:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/60 md:flex-row">
          <p className="text-center md:text-left">
            &copy; {currentYear} Lodhi Medical Store. All rights reserved.
          </p>
          <nav
            aria-label="Legal information"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#ffc928]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#ffc928]"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/return-policy"
              className="transition-colors hover:text-[#ffc928]"
            >
              Return Policy
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
