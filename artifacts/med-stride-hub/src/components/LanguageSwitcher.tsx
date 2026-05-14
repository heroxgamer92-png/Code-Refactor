import { useI18n } from "@/lib/i18n/I18nProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useI18n();
  const isAr = locale === "ar";

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={
        "relative inline-flex items-center rounded-full border border-border/70 bg-card/80 backdrop-blur p-0.5 " +
        (compact ? "h-8" : "h-9")
      }
    >
      <span
        aria-hidden
        className="absolute top-0.5 bottom-0.5 rounded-full transition-all duration-500 ease-out"
        style={{
          width: "calc(50% - 2px)",
          left: isAr ? "calc(50% + 0px)" : "2px",
          background: "var(--gradient-gold)",
          boxShadow: "var(--shadow-soft)",
        }}
      />
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={!isAr}
        className={
          "relative z-10 px-3 text-[0.72rem] font-semibold tracking-wide transition-colors duration-300 " +
          (isAr ? "text-foreground/65" : "text-white")
        }
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ar")}
        aria-pressed={isAr}
        className={
          "relative z-10 px-3 text-[0.72rem] font-semibold tracking-wide transition-colors duration-300 " +
          (isAr ? "text-white" : "text-foreground/65")
        }
      >
        ع
      </button>
    </div>
  );
}
