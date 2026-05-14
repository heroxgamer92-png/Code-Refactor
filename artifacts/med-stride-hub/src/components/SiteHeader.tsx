import { Link } from "wouter";
import { HeartIcon } from "./MedicalDecor";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function SiteHeader() {
  const { t } = useI18n();
  return (
    <header className="sticky top-0 z-40 glass border-b border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
            style={{ background: "var(--gradient-gold)" }}
          >
            <HeartIcon className="w-4 h-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-ink text-base tracking-tight">
              zIAd&apos;s <span className="gold-text font-display italic">MED</span>
            </span>
            <span className="text-[0.58rem] tracking-[0.28em] text-muted-foreground uppercase mt-0.5">
              {t.tagline}
            </span>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          <Link href="/" className="text-foreground/70 hover:text-foreground transition-colors">
            {t.nav.home}
          </Link>
          <Link href="/" className="text-foreground/70 hover:text-foreground transition-colors">
            {t.nav.guide}
          </Link>
          <Link href="/about" className="text-foreground/70 hover:text-foreground transition-colors">
            {t.nav.about}
          </Link>
          <Link href="/contact" className="text-foreground/70 hover:text-foreground transition-colors">
            {t.nav.contact}
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher compact />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
