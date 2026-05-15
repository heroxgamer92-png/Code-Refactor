import { useState, useEffect } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth, getToken } from "@/lib/auth/AuthContext";
import { ECGLine, HeartIcon } from "@/components/MedicalDecor";
import { GoldBackdrop } from "@/components/GoldBackdrop";

interface DashboardStats {
  decks: number;
  dueCards: number;
  posts: number;
  totalStudyMinutes: number;
  totalCardsReviewed: number;
  xp: number;
  level: number;
  xpProgress: number;
  xpForNext: number;
  streak: number;
}

interface Achievement { badge_id: string; achieved_at: string; }

const BADGE_ICONS: Record<string, string> = {
  first_login: "🎯", streak_3: "🔥", streak_7: "⚡", cards_10: "🗂",
  cards_50: "📚", forum_post: "💬", ai_chat: "🤖", level_5: "⭐",
};
const BADGE_LABELS: Record<string, string> = {
  first_login: "First Login", streak_3: "3-Day Streak", streak_7: "7-Day Streak",
  cards_10: "10 Flashcards", cards_50: "50 Flashcards", forum_post: "Community Member",
  ai_chat: "AI User", level_5: "Level 5",
};

const QUICK_TOOLS = [
  { icon: "🤖", label: "AI Assistant", desc: "Ask any medical question", href: "/ai-assistant", color: "var(--gold)" },
  { icon: "🗂", label: "Flashcards", desc: "Review your cards", href: "/flashcards", color: "#6366f1" },
  { icon: "🛠", label: "AI Tools", desc: "Generate questions", href: "/tools", color: "#0ea5e9" },
  { icon: "🕐", label: "Focus Mode", desc: "Pomodoro timer", href: "/focus", color: "#10b981" },
  { icon: "💬", label: "Community", desc: "Ask & discuss", href: "/forum", color: "#f59e0b" },
  { icon: "📖", label: "NotebookLM Guide", desc: "Start reading", href: "/notebooklm-guide", color: "#ec4899" },
];

export function DashboardPage() {
  const { user, isOwner } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch("/api/user/dashboard", { headers: { Authorization: `Bearer ${getToken()}` } });
        if (r.ok) {
          const d = await r.json();
          setStats(d.stats);
          setAchievements(d.achievements);
        } else setError("Failed to load dashboard");
      } catch { setError("Connection error"); }
      finally { setLoading(false); }
    })();
  }, []);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />

      <main className="max-w-7xl mx-auto px-5 lg:px-10 py-10 lg:py-14">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[var(--gold-deep)] font-semibold mb-2">{greeting}</p>
            <h1 className="text-3xl md:text-4xl font-bold text-ink">
              Dr. {user?.name?.split(" ")[0]} 👋
            </h1>
            {isOwner && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: "var(--gradient-gold)" }}>
                👑 Platform Owner
              </div>
            )}
          </div>
          {isOwner && (
            <Link href="/zm-admin" className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--gold-soft)]/60 text-[var(--gold-deep)] hover:bg-accent text-sm font-medium transition-colors">
              ⚙️ Admin Dashboard
            </Link>
          )}
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <svg className="w-8 h-8 animate-spin text-[var(--gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" strokeOpacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
            </svg>
          </div>
        )}
        {error && <div className="text-sm text-red-500 mb-6">{error}</div>}

        {stats && (
          <>
            {/* XP + level card */}
            <div className="rounded-3xl border border-[var(--gold-soft)]/50 bg-card p-6 mb-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "var(--gradient-gold)" }} />
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0" style={{ background: "var(--gradient-gold)" }}>
                    {stats.level}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">Current Level</p>
                    <p className="text-2xl font-bold text-ink">Level {stats.level}</p>
                    <p className="text-xs text-muted-foreground">{stats.xp} XP total</p>
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between text-xs text-muted-foreground mb-2">
                    <span>Progress to Level {stats.level + 1}</span>
                    <span>{stats.xpProgress}/100 XP</span>
                  </div>
                  <div className="h-3 rounded-full bg-border/60 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${stats.xpProgress}%`, background: "var(--gradient-gold)" }} />
                  </div>
                  {stats.streak > 0 && (
                    <p className="text-sm text-orange-500 font-semibold mt-2">🔥 {stats.streak}-day study streak! Keep it up!</p>
                  )}
                </div>
              </div>
              <ECGLine className="absolute bottom-2 right-0 w-48 h-5 text-[var(--gold)] opacity-20" />
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: "🗂", label: "Flashcard Decks", value: stats.decks, sub: "created" },
                { icon: "📅", label: "Cards Due Today", value: stats.dueCards, sub: "need review", urgent: stats.dueCards > 0 },
                { icon: "⏱", label: "Study Minutes", value: stats.totalStudyMinutes, sub: "total" },
                { icon: "💬", label: "Forum Posts", value: stats.posts, sub: "contributed" },
              ].map((s) => (
                <div key={s.label} className={`rounded-2xl border bg-card p-5 shadow-sm ${s.urgent ? "border-orange-300 dark:border-orange-700" : "border-border/60"}`}>
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <p className="text-3xl font-bold gold-text mb-0.5">{s.value}</p>
                  <p className="text-xs font-medium text-ink">{s.label}</p>
                  <p className="text-[0.65rem] text-muted-foreground">{s.sub}</p>
                </div>
              ))}
            </div>

            {/* Quick tools */}
            <div className="mb-8">
              <h2 className="text-lg font-bold text-ink mb-4">Quick Access</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {QUICK_TOOLS.map((tool) => (
                  <Link key={tool.href} href={tool.href}
                    className="group rounded-2xl border border-border/60 bg-card p-4 hover:shadow-md hover:-translate-y-0.5 transition-all text-center">
                    <div className="text-3xl mb-2">{tool.icon}</div>
                    <p className="text-xs font-semibold text-ink group-hover:text-[var(--gold-deep)] transition-colors">{tool.label}</p>
                    <p className="text-[0.62rem] text-muted-foreground mt-0.5 hidden sm:block">{tool.desc}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Achievements */}
            {achievements.length > 0 && (
              <div>
                <h2 className="text-lg font-bold text-ink mb-4">Recent Achievements</h2>
                <div className="flex flex-wrap gap-3">
                  {achievements.map((a) => (
                    <div key={a.badge_id} className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border border-[var(--gold-soft)]/50 bg-card" style={{ background: "color-mix(in oklab,var(--gold) 5%,white)" }}>
                      <span className="text-xl">{BADGE_ICONS[a.badge_id] ?? "🏅"}</span>
                      <div>
                        <p className="text-xs font-semibold text-ink">{BADGE_LABELS[a.badge_id] ?? a.badge_id}</p>
                        <p className="text-[0.6rem] text-muted-foreground">{new Date(a.achieved_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Empty state for new users */}
            {stats.decks === 0 && stats.posts === 0 && (
              <div className="rounded-3xl border border-dashed border-[var(--gold-soft)] bg-card/50 p-10 text-center mt-8">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-ink mb-2">Start your learning journey</h3>
                <p className="text-muted-foreground mb-6 max-w-sm mx-auto">Create your first flashcard deck, chat with the AI assistant, or read a guide to get started.</p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href="/flashcards" className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold" style={{ background: "var(--gradient-gold)" }}>
                    Create Flashcards
                  </Link>
                  <Link href="/ai-assistant" className="px-5 py-2.5 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent">
                    Try AI Assistant
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
