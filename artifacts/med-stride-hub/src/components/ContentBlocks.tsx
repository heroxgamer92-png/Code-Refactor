import type { ReactNode } from "react";
import { HeartIcon, ECGLine } from "./MedicalDecor";

export function SectionTitle({
  index,
  kicker,
  title,
}: {
  index: string;
  kicker?: string;
  title: string;
}) {
  return (
    <header className="mb-10">
      <div className="flex items-center gap-4 mb-5">
        <span className="text-xs font-semibold tracking-[0.3em] text-[var(--gold-deep)]">
          {index}
        </span>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[var(--gold-soft)] to-transparent" />
        {kicker && (
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            {kicker}
          </span>
        )}
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-ink leading-[1.25]">
        {title}
      </h2>
    </header>
  );
}

export function TipBox({
  title,
  children,
  variant = "tip",
}: {
  title: string;
  children: ReactNode;
  variant?: "tip" | "hack" | "quote";
}) {
  const styles = {
    tip: "from-[var(--beige)] to-white border-[var(--gold-soft)]/60",
    hack: "from-white to-[var(--beige)] border-[var(--gold)]/40",
    quote: "from-[var(--beige)]/60 to-white border-[var(--gold-soft)]/40",
  }[variant];

  return (
    <aside
      className={`my-10 relative rounded-2xl border bg-gradient-to-bl ${styles} p-7 md:p-8 card-shadow overflow-hidden`}
    >
      <div className="absolute -top-6 -left-6 text-[var(--gold-soft)]/30 pointer-events-none">
        <HeartIcon className="w-24 h-24" />
      </div>
      <div className="relative">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--gold)]/15 text-[var(--gold-deep)]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M12 2l2.4 7.4H22l-6.2 4.5L18.2 21 12 16.5 5.8 21l2.4-7.1L2 9.4h7.6z" />
            </svg>
          </span>
          <h3 className="font-bold text-ink text-lg">{title}</h3>
        </div>
        <div className="text-[0.98rem] leading-[1.9] text-foreground/80">
          {children}
        </div>
      </div>
    </aside>
  );
}

export function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="my-8 space-y-4">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-4 p-5 rounded-xl bg-white border border-border/60 soft-shadow hover:border-[var(--gold-soft)] transition-colors"
        >
          <span
            className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white"
            style={{ background: "var(--gradient-gold)" }}
          >
            {i + 1}
          </span>
          <span className="pt-1.5 text-foreground/85 leading-relaxed flex-1">{item}</span>
        </li>
      ))}
    </ol>
  );
}

export function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="my-6 space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-foreground/80 leading-relaxed">
          <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--gold)] flex-shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="my-12 relative px-6 py-2 text-center">
      <ECGLine className="w-32 h-6 mx-auto text-[var(--gold-soft)] mb-4 opacity-70" />
      <p className="font-display text-2xl md:text-3xl leading-[1.6] text-ink italic max-w-2xl mx-auto">
        "{children}"
      </p>
      <ECGLine className="w-32 h-6 mx-auto text-[var(--gold-soft)] mt-4 opacity-70 rotate-180" />
    </blockquote>
  );
}

export function FeatureCard({
  number,
  title,
  description,
  image,
}: {
  number: string;
  title: string;
  description: ReactNode;
  image?: string;
}) {
  return (
    <article className="group rounded-2xl bg-white border border-border/60 overflow-hidden card-shadow hover:premium-shadow transition-all duration-500 hover:-translate-y-1">
      {image && (
        <div className="aspect-[16/9] overflow-hidden bg-[var(--beige)]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      )}
      <div className="p-7">
        <span className="text-xs font-semibold tracking-[0.25em] text-[var(--gold-deep)]">
          {number}
        </span>
        <h3 className="mt-2 text-xl font-bold text-ink">{title}</h3>
        <div className="mt-3 text-foreground/75 leading-[1.85] text-[0.95rem]">
          {description}
        </div>
      </div>
    </article>
  );
}
