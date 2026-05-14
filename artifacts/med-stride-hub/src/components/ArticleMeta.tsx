export function ArticleMeta({
  author = "د. زياد",
  readingMinutes = 8,
  updated = "12 مايو 2026",
  category = "ذكاء اصطناعي للطب",
}: {
  author?: string;
  readingMinutes?: number;
  updated?: string;
  category?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground border-y border-border/60 py-5 mb-10">
      <span className="inline-flex items-center gap-2">
        <span className="w-8 h-8 rounded-full text-white text-xs font-bold flex items-center justify-center" style={{ background: "var(--gradient-gold)" }}>ز</span>
        <span className="text-foreground/85">{author}</span>
      </span>
      <span className="w-px h-4 bg-border" />
      <span className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2" strokeLinecap="round"/>
        </svg>
        {readingMinutes} دقائق قراءة
      </span>
      <span className="w-px h-4 bg-border" />
      <span className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round"/>
        </svg>
        آخر تحديث: {updated}
      </span>
      <span className="w-px h-4 bg-border hidden sm:block" />
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[var(--gold-deep)] bg-[var(--beige)] text-xs font-medium">
        {category}
      </span>
    </div>
  );
}
