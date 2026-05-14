import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { HeartIcon } from "./MedicalDecor";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SearchBar, SearchTrigger } from "./SearchBar";
import { useI18n } from "@/lib/i18n/I18nProvider";

const NAV_LINKS = (t: ReturnType<typeof useI18n>["t"]) => [
  { label: t.nav.home, href: "/" },
  { label: t.nav.guide, href: "/notebooklm-guide" },
  { label: t.nav.hub, href: "/#hub" },
  { label: t.nav.about, href: "/about" },
  { label: t.nav.contact, href: "/contact" },
];

export function SiteHeader() {
  const { t } = useI18n();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  /* Scroll-aware glass effect */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => { setMobileOpen(false); setSearchOpen(false); }, [location]);

  /* Cmd+K / Ctrl+K keyboard shortcut */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === "Escape") { setSearchOpen(false); setMobileOpen(false); }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  /* Click outside search to close */
  useEffect(() => {
    if (!searchOpen) return;
    const fn = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [searchOpen]);

  const links = NAV_LINKS(t);
  const isActiveLink = (href: string) =>
    href === "/" ? location === href : location.startsWith(href.split("#")[0] || "/");

  function handleNavClick(e: React.MouseEvent, href: string) {
    if (href.includes("#")) {
      e.preventDefault();
      const id = href.split("#")[1];
      const el = document.getElementById(id!);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else window.location.href = href;
    }
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "glass border-b border-border/60 shadow-sm"
            : "bg-background/70 backdrop-blur border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10 h-16 flex items-center gap-4">
          {/* ── Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 me-2">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white flex-shrink-0"
              style={{ background: "var(--gradient-gold)" }}
            >
              <HeartIcon className="w-4 h-4" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-ink text-base tracking-tight">
                zIAd&apos;s{" "}
                <span className="gold-text font-display italic">MED</span>
              </span>
              <span className="text-[0.55rem] tracking-[0.22em] text-muted-foreground uppercase mt-0.5 hidden sm:block">
                {t.tagline}
              </span>
            </div>
          </Link>

          {/* ── Desktop nav ── */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm flex-1">
            {links.map((l) => {
              const active = isActiveLink(l.href);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => handleNavClick(e, l.href)}
                  className={`relative py-1 transition-colors ${
                    active
                      ? "text-foreground font-semibold"
                      : "text-foreground/65 hover:text-foreground"
                  }`}
                >
                  {l.label}
                  {active && (
                    <span
                      className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full"
                      style={{ background: "var(--gradient-gold)" }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* ── Search trigger (desktop) ── */}
          <div className="flex-1 md:flex-none" />
          <SearchTrigger onClick={() => setSearchOpen(true)} />

          {/* ── Right controls — always visible ── */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* Mobile search icon */}
            <button
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search"
              className="sm:hidden w-9 h-9 rounded-full border border-border/70 flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
              </svg>
            </button>

            {/* Language switcher — always visible */}
            <LanguageSwitcher compact />

            {/* Theme toggle — always visible */}
            <ThemeToggle />

            {/* Hamburger — mobile only */}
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

        {/* ── Inline search bar (expands below header when open on desktop) ── */}
        {searchOpen && (
          <div ref={searchRef} className="border-t border-border/60 bg-background/95 backdrop-blur px-5 lg:px-10 py-3">
            <div className="max-w-2xl mx-auto">
              <SearchBar onClose={() => setSearchOpen(false)} />
            </div>
          </div>
        )}
      </header>

      {/* ── Mobile nav drawer ── */}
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
        {/* Drawer */}
        <div
          className={`absolute top-16 start-0 end-0 glass border-b border-border/60 shadow-xl transition-all duration-300 overflow-hidden ${
            mobileOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col p-4 gap-1">
            {links.map((l) => {
              const active = isActiveLink(l.href);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (l.href.includes("#")) {
                      e.preventDefault();
                      setTimeout(() => {
                        const id = l.href.split("#")[1];
                        const el = document.getElementById(id!);
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                        else window.location.href = l.href;
                      }, 200);
                    }
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    active
                      ? "bg-accent text-foreground"
                      : "text-foreground/75 hover:bg-accent/60 hover:text-foreground"
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: active ? "var(--gradient-gold)" : "var(--border)" }}
                  />
                  {l.label}
                </a>
              );
            })}
            {/* Mobile search row */}
            <div className="px-4 pt-2 pb-1">
              <SearchBar onClose={() => setMobileOpen(false)} />
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
