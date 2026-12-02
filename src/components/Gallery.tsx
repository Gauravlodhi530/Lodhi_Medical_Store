import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const galleryImages = [
  {
    src: "/lodhi-medical-store-faridabad.webp",
    alt: "Lodhi Medical Store storefront and shop sign in Sanjay Enclave, Faridabad.",
    caption: "Lodhi Medical Store, Faridabad",
  },
  {
    src: "/images/gallery-professional.webp",
    alt: "Illustrative stock portrait of a healthcare professional.",
    caption: "Healthcare professionals",
  },
  {
    src: "/images/gallery-support.webp",
    alt: "Illustrative stock photo of two people offering a supportive hand.",
    caption: "Care and support",
  },
  {
    src: "/images/gallery-stethoscope.webp",
    alt: "Illustrative stock photo of a stethoscope and basic medical supplies.",
    caption: "Medical essentials",
  },
];

type GalleryProps = {
  preview?: boolean;
  headingLevel?: "h1" | "h2";
};

export function Gallery({ preview = false, headingLevel = "h2" }: GalleryProps) {
  const images = preview ? galleryImages.slice(0, 3) : galleryImages;
  const Heading = headingLevel;

  return (
    <section
      id="gallery"
      className="border-t border-[var(--color-background-alt)] bg-[var(--color-background-main)] py-16 sm:py-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <p className="mb-3 inline-flex rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            Healthcare Gallery
          </p>
          <Heading className="mb-3 font-poppins text-3xl font-bold text-[var(--color-text-dark)] sm:text-4xl">
            Everyday care, <span className="text-[var(--color-primary)]">in focus</span>
          </Heading>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--color-text-dark)]/70 sm:text-base">
            The storefront photo shows Lodhi Medical Store. Other licensed stock photos are illustrative and do not depict the store or its staff.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {images.map((image) => (
            <figure
              key={image.src}
              className="overflow-hidden rounded-2xl border border-[var(--color-background-alt)] bg-[var(--color-background-alt)] shadow-sm"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <figcaption className="px-4 py-3 font-poppins text-sm font-semibold text-[var(--color-text-dark)]">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {preview && (
          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)] px-5 py-3 text-sm font-semibold text-[var(--color-primary)] transition-colors hover:bg-[var(--color-secondary)]"
            >
              View the gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
