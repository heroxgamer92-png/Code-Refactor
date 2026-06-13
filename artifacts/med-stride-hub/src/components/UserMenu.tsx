import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth/AuthContext";

export function UserMenu() {
  const { user, logout, isOwner } = useAuth();
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const fn = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open]);

  if (!user) return null;

  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const xpProgress = Math.round((user.xp % 100));

  function goTo(path: string) { navigate(path); setOpen(false); }
  function handleLogout() { logout(); navigate("/"); setOpen(false); }

  const menuItems = [
    { icon: "⬡", label: "Dashboard", path: "/dashboard" },
    { icon: "🧠", label: "AI Study Flow", path: "/study-flow" },
    { icon: "📅", label: "Smart Planner", path: "/study-planner" },
    { icon: "👥", label: "Study Twin", path: "/study-twin" },
    { icon: "⚡", label: "Exam Panic Mode", path: "/exam-panic" },
    { icon: "🗂", label: "Flashcards", path: "/flashcards" },
    { icon: "💬", label: "Community", path: "/forum" },
  ];

  return (
    <div ref={ref} className="relative flex-shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-border/70 hover:border-[var(--gold-soft)] transition-colors p-1 pe-2.5"
        aria-label="User menu"
        aria-expanded={open}
      >
        {/* Avatar */}
        <span
          className="w-7 h-7 rounded-full flex items-center justify-center text-[0.7rem] font-bold text-white flex-shrink-0"
          style={{ background: "var(--gradient-gold)" }}
        >
          {initials}
        </span>
        {/* Name + level */}
        <div className="hidden md:flex flex-col leading-none text-start">
          <span className="text-[0.72rem] font-semibold text-ink truncate max-w-[80px]">{user.name.split(" ")[0]}</span>
          <span className="text-[0.6rem] text-muted-foreground">Lv.{user.level}</span>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 text-muted-foreground hidden md:block">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute end-0 top-full mt-2 w-64 rounded-2xl border border-border/70 bg-card shadow-xl overflow-hidden z-50">
          {/* User info */}
          <div className="px-4 py-3.5 border-b border-border/50">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: "var(--gradient-gold)" }}>
                {initials}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink truncate">{user.name}</p>
                <p className="text-[0.67rem] text-muted-foreground truncate">{user.email}</p>
                {isOwner && (
                  <span className="inline-block mt-0.5 text-[0.58rem] uppercase tracking-wide text-white px-1.5 py-px rounded-full" style={{ background: "var(--gradient-gold)" }}>Owner</span>
                )}
              </div>
            </div>
            {/* XP bar */}
            <div className="mt-3">
              <div className="flex justify-between text-[0.6rem] text-muted-foreground mb-1">
                <span>Level {user.level}</span>
                <span>{xpProgress}/100 XP</span>
              </div>
              <div className="h-1.5 rounded-full bg-border/60 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${xpProgress}%`, background: "var(--gradient-gold)" }} />
              </div>
            </div>
            {user.streak > 0 && (
              <p className="text-[0.62rem] text-orange-500 font-medium mt-1.5">🔥 {user.streak}-day streak</p>
            )}
          </div>

          {/* Menu items */}
          <nav className="py-1">
            {menuItems.map((item) => (
              <button key={item.path} type="button" onClick={() => goTo(item.path)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:bg-accent/80 hover:text-foreground transition-colors text-start">
                <span className="text-base w-5 text-center">{item.icon}</span>
                {item.label}
              </button>
            ))}

            {/* Owner-only admin link */}
            {isOwner && (
              <>
                <div className="h-px bg-border/50 mx-4 my-1" />
                <button type="button" onClick={() => goTo("/zm-admin")}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-[var(--gold-deep)] hover:bg-accent/80 transition-colors text-start">
                  <span className="text-base w-5 text-center">⚙️</span>
                  Admin Dashboard
                </button>
              </>
            )}
          </nav>

          {/* Logout */}
          <div className="border-t border-border/50 p-2">
            <button type="button" onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/60 rounded-xl transition-colors text-start">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
