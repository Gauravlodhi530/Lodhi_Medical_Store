import Image from "next/image";

export default function Loading() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-[var(--color-background-main)] px-6 text-center"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center">
        <Image
          src="/lodhi-medical-store-logo.webp"
          alt="Lodhi Medical Store"
          width={88}
          height={88}
          priority
          className="mb-6 h-20 w-20 object-contain"
        />
        <div
          aria-hidden="true"
          className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[var(--color-secondary)] border-t-[var(--color-primary)] motion-reduce:animate-none"
        />
        <p className="font-poppins text-sm font-semibold text-[var(--color-text-dark)]">
          Loading…
        </p>
        <p className="mt-1 text-xs text-[var(--color-text-dark)]/65">
          Lodhi Medical Store
        </p>
      </div>
    </main>
  );
}
