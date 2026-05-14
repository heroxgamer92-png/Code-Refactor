import { Link } from "wouter";

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="مسار التصفح" className="text-xs text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {it.to ? (
              <Link href={it.to} className="hover:text-[var(--gold-deep)] transition-colors">{it.label}</Link>
            ) : (
              <span className="text-foreground/85">{it.label}</span>
            )}
            {i < items.length - 1 && <span className="opacity-50">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
