import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { UserMenu } from "./UserMenu";
import { useAuth } from "@/lib/auth/AuthContext";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Tools", href: "/#tools" },
  { label: "Premium", href: "/premium" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const PLATFORM_LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "AI Flow", href: "/study-flow" },
  { label: "Planner", href: "/study-planner" },
  { label: "Twin", href: "/study-twin" },
  { label: "Panic", href: "/exam-panic" },
  { label: "Forum", href: "/forum" },
];

export function EasyALogoMark({ size = 36 }: { size?: number }) {
  return (
    <span
      className="flex items-center justify-center rounded-xl text-white font-bold flex-shrink-0"
      style={{ width: size, height: size, background: "var(--gradient-gold)", fontSize: size * 0.44, lineHeight: 1 }}
    >
      A<sup style={{ fontSize: "0.55em", verticalAlign: "super", lineHeight: 0 }}>+</sup>
    </span>
  );
}

function EasyALogo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-bold tracking-tight leading-none ${className}`}>
      Easy{" "}
      <span className="font-display" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        A<sup style={{ fontSize: "0.6em", verticalAlign: "super", lineHeight: 0 }}>+</sup>
      </span>
    </span>
  );
}

export function SiteHeader() {
  const { user, loading } = useAuth();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileOpen(false); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location.startsWith(href.split("#")[0]!.replace(/\/$/, "") || "/x");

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
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "glass border-b border-border/60 shadow-sm" : "bg-background/70 backdrop-blur border-b border-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center gap-2 overflow-hidden">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 me-2">
            <EasyALogoMark size={34} />
            <div className="hidden sm:flex flex-col leading-none">
              <EasyALogo className="text-base text-ink" />
              <span className="text-[0.5rem] tracking-[0.22em] text-muted-foreground uppercase mt-0.5">AI Study Platform</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm flex-1 min-w-0">
            {NAV_LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <a key={l.href} href={l.href} onClick={(e) => handleNavClick(e, l.href)}
                  className={`relative py-1 whitespace-nowrap transition-colors flex-shrink-0 ${active ? "text-foreground font-semibold" : "text-foreground/65 hover:text-foreground"}`}>
                  {l.label}
                  {active && <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full" style={{ background: "var(--gradient-gold)" }} />}
                </a>
              );
            })}

            {/* Platform links when logged in */}
            {user && (
              <>
                <div className="h-4 w-px bg-border/60 mx-0.5 flex-shrink-0" />
                {PLATFORM_LINKS.map((l) => {
                  const active = location.startsWith(l.href);
                  return (
                    <Link key={l.href} href={l.href}
                      className={`relative py-1 whitespace-nowrap transition-colors flex-shrink-0 text-xs font-medium ${active ? "text-foreground" : "text-foreground/55 hover:text-foreground"}`}>
                      {l.label}
                      {active && <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full" style={{ background: "var(--gradient-gold)" }} />}
                    </Link>
                  );
                })}
              </>
            )}
          </nav>

          <div className="flex-1 lg:flex-none" />

          {/* Right controls */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {/* Language switcher — always visible */}
            <LanguageSwitcher compact />
            <ThemeToggle />

            {!loading && (
              user ? (
                <UserMenu />
              ) : (
                <div className="hidden sm:flex items-center gap-1.5">
                  <Link href="/login" className="px-3 py-1.5 rounded-lg text-xs font-medium text-foreground/80 hover:text-foreground hover:bg-accent transition-colors whitespace-nowrap">
                    Sign in
                  </Link>
                  <Link href="/signup"
                    className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:scale-[1.03] whitespace-nowrap"
                    style={{ background: "var(--gradient-gold)" }}>
                    Get started free
                  </Link>
                </div>
              )
            )}

            {/* Hamburger */}
            <button onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden w-9 h-9 rounded-full border border-border/70 flex items-center justify-center text-foreground/70 hover:text-foreground transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                {mobileOpen
                  ? <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  : <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-30 lg:hidden transition-all duration-300 ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div className={`absolute inset-0 bg-foreground/20 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)} />
        <div className={`absolute top-16 start-0 end-0 glass border-b border-border/60 shadow-xl transition-all duration-300 overflow-y-auto overflow-x-hidden ${mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"}`}>
          <nav className="flex flex-col p-4 gap-1">
            {NAV_LINKS.map((l) => {
              const active = isActive(l.href);
              return (
                <a key={l.href} href={l.href}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (l.href.includes("#")) {
                      e.preventDefault();
                      setTimeout(() => {
                        const el = document.getElementById(l.href.split("#")[1]!);
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                        else window.location.href = l.href;
                      }, 200);
                    }
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${active ? "bg-accent text-foreground" : "text-foreground/75 hover:bg-accent/60"}`}>
                  {l.label}
                </a>
              );
            })}

            {user && (
              <>
                <div className="h-px bg-border/50 mx-2 my-1" />
                <p className="text-[0.65rem] text-muted-foreground uppercase tracking-widest px-4 py-1">My Tools</p>
                {[
                  { label: "Dashboard", href: "/dashboard" },
                  { label: "AI Study Flow", href: "/study-flow" },
                  { label: "Smart Planner", href: "/study-planner" },
                  { label: "Study Twin", href: "/study-twin" },
                  { label: "Exam Panic Mode", href: "/exam-panic" },
                  { label: "Flashcards", href: "/flashcards" },
                  { label: "AI Assistant", href: "/ai-assistant" },
                  { label: "Focus Mode", href: "/focus" },
                  { label: "Community Forum", href: "/forum" },
                  { label: "My Profile", href: "/profile" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                    className={`flex items-center px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${location.startsWith(l.href) ? "bg-accent text-foreground" : "text-foreground/75 hover:bg-accent/60"}`}>
                    {l.label}
                  </Link>
                ))}
              </>
            )}

            {!loading && !user && (
              <>
                <div className="h-px bg-border/50 mx-2 my-1" />
                <div className="flex gap-2 px-2 pt-1 pb-2">
                  <Link href="/login" onClick={() => setMobileOpen(false)}
                    className="flex-1 py-2.5 rounded-xl border border-border/60 text-sm font-medium text-center text-foreground hover:bg-accent transition-colors">
                    Sign in
                  </Link>
                  <Link href="/signup" onClick={() => setMobileOpen(false)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white text-center" style={{ background: "var(--gradient-gold)" }}>
                    Get started free
                  </Link>
                </div>
              </>
            )}
          </nav>
        </div>
      </div>
    </>
  );
}
