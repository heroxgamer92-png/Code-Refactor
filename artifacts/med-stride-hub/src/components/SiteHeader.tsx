import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { HeartIcon } from "./MedicalDecor";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useI18n } from "@/lib/i18n/I18nProvider";

const NAV_LINKS = (t: ReturnType<typeof useI18n>["t"]) => [
  { label: t.nav.home, to: "/" },
  { label: t.nav.guide, to: "/#article" },
  { label: t.nav.hub, to: "/#hub" },
  { label: t.nav.about, to: "/about" },
  { label: t.nav.contact, to: "/contact" },
];

export function SiteHeader() {
  const { t } = useI18n();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const links = NAV_LINKS(t);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass border-b border-border/60 shadow-sm"
            : "bg-background/60 backdrop-blur border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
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
              <span className="text-[0.56rem] tracking-[0.24em] text-muted-foreground uppercase mt-0.5 hidden sm:block">
                {t.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm">
            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                onClick={(e) => {
                  if (l.to.includes("#")) {
                    e.preventDefault();
                    const id = l.to.split("#")[1];
                    const el = document.getElementById(id);
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                    else window.location.href = l.to;
                  }
                }}
                className={`relative transition-colors py-1 ${
                  location === l.to.split("#")[0]
                    ? "text-foreground font-semibold"
                    : "text-foreground/65 hover:text-foreground"
                }`}
              >
                {l.label}
                {location === l.to.split("#")[0] && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full" style={{ background: "var(--gradient-gold)" }} />
                )}
              </a>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher compact />
            <ThemeToggle />
            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden w-9 h-9 rounded-full border border-border/70 flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-30 md:hidden transition-all duration-300 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-foreground/20 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        {/* Panel */}
        <div
          className={`absolute top-16 start-0 end-0 glass border-b border-border/60 shadow-xl transition-all duration-300 overflow-hidden ${
            mobileOpen ? "max-h-[22rem] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col p-5 gap-1">
            {links.map((l) => (
              <a
                key={l.to}
                href={l.to}
                onClick={(e) => {
                  setMobileOpen(false);
                  if (l.to.includes("#")) {
                    e.preventDefault();
                    setTimeout(() => {
                      const id = l.to.split("#")[1];
                      const el = document.getElementById(id);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                      else window.location.href = l.to;
                    }, 150);
                  }
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-foreground/80 hover:bg-accent hover:text-foreground transition-colors text-base font-medium"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] opacity-70" />
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
