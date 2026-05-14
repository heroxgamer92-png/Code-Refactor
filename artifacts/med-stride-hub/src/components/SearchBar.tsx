import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { searchArticles, type ArticleEntry } from "@/lib/search/articleIndex";

interface SearchBarProps {
  onClose?: () => void;
}

export function SearchBar({ onClose }: SearchBarProps) {
  const { locale, t } = useI18n();
  const isAr = locale === "ar";
  const [, navigate] = useLocation();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ArticleEntry[]>([]);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  useEffect(() => {
    if (!query.trim()) { setResults([]); setActiveIdx(-1); return; }
    const id = setTimeout(() => {
      setResults(searchArticles(query, locale));
      setActiveIdx(-1);
    }, 160);
    return () => clearTimeout(id);
  }, [query, locale]);

  const goTo = useCallback((entry: ArticleEntry) => {
    navigate(entry.path);
    onClose?.();
    setQuery("");
    setResults([]);
  }, [navigate, onClose]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { onClose?.(); return; }
    if (results.length === 0) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActiveIdx((i) => Math.min(i + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActiveIdx((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && activeIdx >= 0) { e.preventDefault(); goTo(results[activeIdx]); }
  };

  const placeholder = isAr ? "ابحث في المقالات والأدلة…" : "Search articles and guides…";

  return (
    <div className="relative w-full" dir={isAr ? "rtl" : "ltr"}>
      <div className="relative flex items-center">
        {/* Search icon */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="absolute start-3.5 w-4 h-4 text-muted-foreground pointer-events-none"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKey}
          placeholder={placeholder}
          aria-label={placeholder}
          aria-autocomplete="list"
          aria-controls="search-results"
          className="w-full h-10 rounded-xl border border-[var(--gold-soft)]/60 bg-background focus:outline-none focus:border-[var(--gold)] px-4 ps-9 pe-10 text-sm text-foreground placeholder:text-muted-foreground transition-colors"
        />
        {/* Clear / close */}
        {query ? (
          <button
            onClick={() => setQuery("")}
            className="absolute end-2 p-1 rounded text-muted-foreground hover:text-foreground"
            aria-label="Clear search"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        ) : (
          <span className="absolute end-2.5 text-[0.6rem] text-muted-foreground/60 font-mono hidden sm:block">ESC</span>
        )}
      </div>

      {/* Results dropdown */}
      {results.length > 0 && (
        <ul
          id="search-results"
          ref={listRef}
          role="listbox"
          className="absolute z-50 top-full mt-2 w-full rounded-2xl border border-border/70 bg-card shadow-xl overflow-hidden"
        >
          {results.map((entry, i) => {
            const title = locale === "ar" ? entry.title.ar : entry.title.en;
            const desc = locale === "ar" ? entry.description.ar : entry.description.en;
            const cat = locale === "ar" ? entry.category.ar : entry.category.en;
            const isActive = i === activeIdx;
            return (
              <li
                key={entry.slug}
                role="option"
                aria-selected={isActive}
                onClick={() => goTo(entry)}
                onMouseEnter={() => setActiveIdx(i)}
                className={`flex items-start gap-3 px-4 py-3.5 cursor-pointer transition-colors ${
                  isActive ? "bg-accent" : "hover:bg-accent/60"
                } ${i > 0 ? "border-t border-border/50" : ""}`}
              >
                {/* Icon */}
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background: entry.available
                      ? "var(--gradient-gold)"
                      : "color-mix(in oklab,var(--gold) 10%,var(--beige))",
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke={entry.available ? "white" : "var(--gold-deep)"} strokeWidth="1.6" className="w-4 h-4">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <path d="M8 9h8M8 13h5" strokeLinecap="round" />
                  </svg>
                </span>
                {/* Text */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm text-ink truncate">{title}</span>
                    {!entry.available && (
                      <span className="text-[0.58rem] uppercase tracking-wide text-muted-foreground border border-border/60 rounded-full px-1.5 py-px flex-shrink-0">
                        {isAr ? "قريبًا" : "Soon"}
                      </span>
                    )}
                  </div>
                  <p className="text-[0.78rem] text-muted-foreground mt-0.5 line-clamp-1">{desc}</p>
                  <p className="text-[0.66rem] text-[var(--gold-deep)] mt-1 font-medium tracking-wide">{cat}</p>
                </div>
                {/* Arrow */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-1 rtl:-scale-x-100">
                  <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </li>
            );
          })}
        </ul>
      )}

      {/* No results */}
      {query.trim() && results.length === 0 && (
        <div className="absolute z-50 top-full mt-2 w-full rounded-2xl border border-border/70 bg-card shadow-xl px-5 py-6 text-center">
          <p className="text-sm text-muted-foreground">
            {isAr ? `لا توجد نتائج لـ "${query}"` : `No results for "${query}"`}
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            {isAr ? "جرّب كلمات مختلفة" : "Try different keywords"}
          </p>
        </div>
      )}
    </div>
  );
}

/** Compact search trigger button for the header */
export function SearchTrigger({ onClick }: { onClick: () => void }) {
  const { locale } = useI18n();
  const isAr = locale === "ar";
  return (
    <button
      onClick={onClick}
      aria-label={isAr ? "بحث" : "Search"}
      className="hidden sm:flex items-center gap-2 h-9 px-3 rounded-xl border border-border/70 bg-background/80 text-muted-foreground hover:border-[var(--gold-soft)] hover:text-foreground transition-colors text-sm flex-shrink-0"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 flex-shrink-0">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
      </svg>
      <span className="hidden md:block text-[0.78rem] max-w-[120px] truncate">
        {isAr ? "ابحث…" : "Search…"}
      </span>
      <kbd className="hidden lg:inline-block text-[0.6rem] font-mono text-muted-foreground/60 border border-border/60 rounded px-1">⌘K</kbd>
    </button>
  );
}
