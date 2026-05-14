import { useI18n } from "@/lib/i18n/I18nProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useI18n();
  const isAr = locale === "ar";

  return (
    /* Always force LTR so the slider position is correct regardless of document dir */
    <div
      dir="ltr"
      role="group"
      aria-label="Language selector"
      className={
        "relative inline-flex items-center rounded-full border border-border/70 bg-background/80 backdrop-blur p-0.5 flex-shrink-0 " +
        (compact ? "h-8" : "h-9")
      }
    >
      {/* Sliding gold pill */}
      <span
        aria-hidden
        className="absolute top-0.5 bottom-0.5 rounded-full transition-all duration-400 ease-out pointer-events-none"
        style={{
          width: "calc(50% - 2px)",
          left: isAr ? "calc(50% + 2px)" : "2px",
          background: "var(--gradient-gold)",
          boxShadow: "0 1px 6px oklch(0.65 0.13 70 / 0.35)",
        }}
      />
      {/* EN */}
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={!isAr}
        style={{ minWidth: "2.2rem" }}
        className={
          "relative z-10 px-3 text-[0.72rem] font-bold tracking-wide transition-colors duration-300 rounded-full " +
          (!isAr ? "text-white" : "text-foreground/70 hover:text-foreground")
        }
      >
        EN
      </button>
      {/* AR */}
      <button
        type="button"
        onClick={() => setLocale("ar")}
        aria-pressed={isAr}
        style={{ minWidth: "2.2rem" }}
        className={
          "relative z-10 px-3 text-[0.72rem] font-bold tracking-wide transition-colors duration-300 rounded-full " +
          (isAr ? "text-white" : "text-foreground/70 hover:text-foreground")
        }
      >
        ع
      </button>
    </div>
  );
}
