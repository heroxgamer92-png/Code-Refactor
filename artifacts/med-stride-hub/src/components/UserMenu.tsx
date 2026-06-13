import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth/AuthContext";
import { useI18n } from "@/lib/i18n/I18nProvider";
import {
  StudyFlowIcon, PlannerIcon, StudyTwinIcon, ExamPanicIcon,
  FlashcardIcon, ForumIcon, DashboardIcon, ProfileIcon, CrownIcon,
} from "@/components/ToolIcons";

function Avatar({ src, initials, size = 7 }: { src?: string; initials: string; size?: number }) {
  const px = size * 4;
  if (src) {
    return (
      <img src={src} alt="avatar" className={`rounded-full object-cover border-2 border-[var(--gold-soft)]/60 flex-shrink-0`}
        style={{ width: px, height: px }} />
    );
  }
  return (
    <span
      className="rounded-full flex items-center justify-center text-white font-bold flex-shrink-0"
      style={{ width: px, height: px, background: "var(--gradient-gold)", fontSize: px * 0.28 }}>
      {initials}
    </span>
  );
}

export function UserMenu() {
  const { user, logout, isOwner } = useAuth();
  const { t } = useI18n();
  const [, navigate] = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const menuItems: Array<{ icon: React.ReactNode; label: string; path: string }> = [
    { icon: <DashboardIcon className="w-4 h-4" />, label: t.userMenu.menuDashboard, path: "/dashboard" },
    { icon: <StudyFlowIcon className="w-4 h-4" />, label: t.userMenu.menuStudyFlow, path: "/study-flow" },
    { icon: <PlannerIcon className="w-4 h-4" />, label: t.userMenu.menuPlanner, path: "/study-planner" },
    { icon: <StudyTwinIcon className="w-4 h-4" />, label: t.userMenu.menuTwin, path: "/study-twin" },
    { icon: <ExamPanicIcon className="w-4 h-4" />, label: t.userMenu.menuPanic, path: "/exam-panic" },
    { icon: <FlashcardIcon className="w-4 h-4" />, label: t.userMenu.menuFlashcards, path: "/flashcards" },
    { icon: <ForumIcon className="w-4 h-4" />, label: t.userMenu.menuCommunity, path: "/forum" },
    { icon: <ProfileIcon className="w-4 h-4" />, label: t.userMenu.menuProfile, path: "/profile" },
  ];

  useEffect(() => {
    if (!open) return;
    const fn = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open]);

  if (!user) return null;

  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const xpProgress = Math.round(user.xp % 100);

  function goTo(path: string) { navigate(path); setOpen(false); }
  function handleLogout() { logout(); navigate("/"); setOpen(false); }

  return (
    <div ref={ref} className="relative flex-shrink-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-border/70 hover:border-[var(--gold-soft)] transition-colors p-1 pe-2.5"
        aria-label={t.userMenu.ariaUserMenu}
        aria-expanded={open}
      >
        <Avatar src={user.avatar_url} initials={initials} size={7} />
        <div className="hidden md:flex flex-col leading-none text-start">
          <span className="text-[0.72rem] font-semibold text-ink truncate max-w-[80px]">{user.name.split(" ")[0]}</span>
          <span className="text-[0.6rem] text-muted-foreground">{t.userMenu.levelShort(user.level)}</span>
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
              <Avatar src={user.avatar_url} initials={initials} size={10} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink truncate">{user.name}</p>
                <p className="text-[0.67rem] text-muted-foreground truncate">{user.email}</p>
                {isOwner && (
                  <span className="inline-flex items-center gap-1 mt-0.5 text-[0.58rem] uppercase tracking-wide text-white px-1.5 py-px rounded-full" style={{ background: "var(--gradient-gold)" }}>
                    <CrownIcon className="w-2.5 h-2.5" /> {t.userMenu.owner}
                  </span>
                )}
              </div>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-[0.6rem] text-muted-foreground mb-1">
                <span>{t.userMenu.level(user.level)}</span>
                <span>{t.userMenu.xpProgress(xpProgress)}</span>
              </div>
              <div className="h-1.5 rounded-full bg-border/60 overflow-hidden">
                <div className="h-full rounded-full transition-all duration-700" style={{ width: `${xpProgress}%`, background: "var(--gradient-gold)" }} />
              </div>
            </div>
            {user.streak > 0 && (
              <p className="text-[0.62rem] text-orange-500 font-medium mt-1.5">{t.userMenu.streak(user.streak)}</p>
            )}
          </div>

          {/* Menu items */}
          <nav className="py-1">
            {menuItems.map((item) => (
              <button key={item.path} type="button" onClick={() => goTo(item.path)}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-foreground/80 hover:bg-accent/80 hover:text-foreground transition-colors text-start">
                <span className="text-[var(--gold-deep)] w-4 flex-shrink-0">{item.icon}</span>
                {item.label}
              </button>
            ))}

            {/* Owner-only admin link */}
            {isOwner && (
              <>
                <div className="h-px bg-border/50 mx-4 my-1" />
                <button type="button" onClick={() => goTo("/zm-admin")}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-[var(--gold-deep)] hover:bg-accent/80 transition-colors text-start">
                  <CrownIcon className="w-4 h-4 flex-shrink-0" />
                  {t.userMenu.adminDashboard}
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
              {t.userMenu.signOut}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
