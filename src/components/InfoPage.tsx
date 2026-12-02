import type { ReactNode } from "react";

type InfoPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function InfoPage({
  eyebrow,
  title,
  description,
  children,
}: InfoPageProps) {
  return (
    <section className="min-h-[60vh] bg-[var(--color-background-main)] py-14 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <p className="mb-3 inline-flex rounded-full bg-[var(--color-secondary)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
            {eyebrow}
          </p>
          <h1 className="mb-4 font-poppins text-3xl font-bold tracking-tight text-[var(--color-text-dark)] sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-text-dark)]/70 sm:text-lg">
            {description}
          </p>
        </header>
        <div className="mx-auto max-w-4xl space-y-6">{children}</div>
      </div>
    </section>
  );
}
