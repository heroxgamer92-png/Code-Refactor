import { useState, useEffect } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth, getToken } from "@/lib/auth/AuthContext";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import {
  ChartIcon, FocusIcon, FlashcardIcon, StudyFlowIcon, StarIcon, MedalIcon,
} from "@/components/ToolIcons";

interface ProfileData {
  sessions: { completed: number; totalMinutes: number; totalCards: number };
  quizzes: {
    taken: number;
    totalQuestions: number;
    totalCorrect: number;
    avgScore: number;
    bestScore: number;
  };
  filesUploaded: number;
  eventCounts: Record<string, number>;
  topics: Array<{
    topic: string;
    masteryLevel: number;
    questionsAttempted: number;
    questionsCorrect: number;
    sessionsCount: number;
    lastStudiedAt: string | null;
  }>;
  timeline: Array<{
    date: string;
    studyMinutes: number;
    cardsReviewed: number;
    quizzesTaken: number;
    questionsAnswered: number;
    questionsCorrect: number;
    xpEarned: number;
  }>;
  recentQuizzes: Array<{
    id: number;
    topic: string | null;
    quizType: string;
    totalQuestions: number;
    correctAnswers: number;
    scorePercent: number;
    createdAt: string;
  }>;
}

function Spinner() {
  return (
    <svg className="w-8 h-8 animate-spin text-[var(--gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}

/** Premium upgrade gate shown to non-premium users. */
function LockedState() {
  const { t } = useI18n();
  const sp = t.studyProfile;
  return (
    <div className="rounded-3xl border border-[var(--gold-soft)]/60 bg-card p-8 md:p-12 relative overflow-hidden text-center max-w-2xl mx-auto">
      <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "var(--gradient-gold)" }} />
      <div className="flex justify-center mb-5">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white" style={{ background: "var(--gradient-gold)" }}>
          <ChartIcon className="w-8 h-8" />
        </div>
      </div>
      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-[var(--gold-deep)] mb-3" style={{ background: "color-mix(in oklab,var(--gold) 12%,var(--card))" }}>
        {sp.lockedBadge}
      </span>
      <h2 className="text-2xl md:text-3xl font-bold text-ink mb-3">{sp.lockedTitle}</h2>
      <p className="text-muted-foreground mb-6 max-w-md mx-auto">{sp.lockedBody}</p>
      <ul className="text-left max-w-sm mx-auto space-y-2.5 mb-8">
        {sp.lockedFeatures.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
            <span className="text-[var(--gold-deep)] mt-0.5">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/premium" className="px-6 py-3 rounded-xl text-white text-sm font-semibold shadow-sm" style={{ background: "var(--gradient-gold)" }}>
          {sp.lockedCta}
        </Link>
        <Link href="/dashboard" className="px-6 py-3 rounded-xl border border-border/60 text-sm font-semibold text-foreground hover:bg-accent">
          {sp.lockedBackToDashboard}
        </Link>
      </div>
    </div>
  );
}

/** 30-day study-minutes bar chart (pure CSS, no chart library). */
function Timeline({ data }: { data: ProfileData["timeline"] }) {
  const { t } = useI18n();
  const sp = t.studyProfile;
  if (data.length === 0) {
    return <p className="text-sm text-muted-foreground py-6 text-center">{sp.progressEmpty}</p>;
  }
  const max = Math.max(...data.map((d) => d.studyMinutes), 1);
  return (
    <div>
      <div className="flex items-end gap-1 h-40" dir="ltr">
        {data.map((d) => {
          const h = Math.max((d.studyMinutes / max) * 100, d.studyMinutes > 0 ? 6 : 2);
          return (
            <div key={d.date} className="flex-1 flex flex-col justify-end group relative" title={`${d.date} · ${d.studyMinutes} min · ${d.questionsAnswered} Q`}>
              <div
                className="rounded-t transition-all"
                style={{
                  height: `${h}%`,
                  background: d.studyMinutes > 0 ? "var(--gradient-gold)" : "var(--border)",
                  minHeight: "2px",
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm inline-block" style={{ background: "var(--gradient-gold)" }} />
          {sp.metricMinutes}
        </span>
      </div>
    </div>
  );
}

export function StudyProfilePage() {
  const { isPremium } = useAuth();
  const { t } = useI18n();
  const sp = t.studyProfile;
  const [data, setData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isPremium) {
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const r = await fetch("/api/learning/profile", { headers: { Authorization: `Bearer ${getToken()}` } });
        if (r.ok) {
          setData(await r.json() as ProfileData);
        } else if (r.status === 403) {
          // Premium lapsed between client state and server check.
          setData(null);
        } else {
          setError(sp.errLoad);
        }
      } catch {
        setError(sp.errConn);
      } finally {
        setLoading(false);
      }
    })();
  }, [isPremium]);

  const accuracy =
    data && data.quizzes.totalQuestions > 0
      ? Math.round((data.quizzes.totalCorrect / data.quizzes.totalQuestions) * 100)
      : 0;

  const hasAnyData =
    !!data &&
    (data.sessions.completed > 0 ||
      data.quizzes.taken > 0 ||
      data.filesUploaded > 0 ||
      data.topics.length > 0 ||
      data.timeline.length > 0);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <GoldBackdrop />
      <SiteHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-10 py-10 lg:py-14">
        {/* Header */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.25em] text-[var(--gold-deep)] font-semibold mb-2">{sp.eyebrow}</p>
          <div className="flex items-center gap-3">
            <ChartIcon className="w-8 h-8 text-[var(--gold-deep)]" />
            <h1 className="text-3xl md:text-4xl font-bold text-ink">{sp.title}</h1>
          </div>
          <p className="text-muted-foreground mt-2 max-w-2xl">{sp.subtitle}</p>
        </div>

        {!isPremium && <LockedState />}

        {isPremium && loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Spinner />
            <p className="text-sm text-muted-foreground">{sp.loading}</p>
          </div>
        )}

        {isPremium && error && <div className="text-sm text-red-500 mb-6">{error}</div>}

        {isPremium && !loading && !error && !data && <LockedState />}

        {isPremium && !loading && !error && data && !hasAnyData && (
          <div className="rounded-3xl border border-dashed border-[var(--gold-soft)] bg-card/50 p-10 text-center">
            <div className="flex justify-center mb-4">
              <StudyFlowIcon className="w-12 h-12 text-[var(--gold)]" />
            </div>
            <h3 className="text-xl font-bold text-ink mb-2">{sp.emptyTitle}</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">{sp.emptyBody}</p>
            <Link href="/tools" className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold inline-block" style={{ background: "var(--gradient-gold)" }}>
              {sp.emptyCta}
            </Link>
          </div>
        )}

        {isPremium && !loading && !error && data && hasAnyData && (
          <>
            {/* Stat cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { icon: <FocusIcon className="w-5 h-5 text-emerald-500" />, value: data.sessions.completed, label: sp.statSessions, sub: sp.statSessionsSub },
                { icon: <StarIcon className="w-5 h-5 text-[var(--gold-deep)]" />, value: data.sessions.totalMinutes, label: sp.statMinutes, sub: sp.statMinutesSub },
                { icon: <StudyFlowIcon className="w-5 h-5 text-sky-500" />, value: data.filesUploaded, label: sp.statFiles, sub: sp.statFilesSub },
                { icon: <FlashcardIcon className="w-5 h-5 text-indigo-500" />, value: data.quizzes.taken, label: sp.statQuizzes, sub: sp.statQuizzesSub },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
                  <div className="mb-2">{s.icon}</div>
                  <p className="text-3xl font-bold gold-text mb-0.5">{s.value}</p>
                  <p className="text-xs font-medium text-ink">{s.label}</p>
                  <p className="text-[0.65rem] text-muted-foreground">{s.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {/* Quiz performance */}
              <div className="rounded-3xl border border-[var(--gold-soft)]/50 bg-card p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "var(--gradient-gold)" }} />
                <h2 className="text-lg font-bold text-ink mb-5">{sp.quizPerfTitle}</h2>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{sp.avgScore}</p>
                    <p className="text-3xl font-bold gold-text">{data.quizzes.avgScore}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{sp.bestScore}</p>
                    <p className="text-3xl font-bold gold-text">{data.quizzes.bestScore}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{sp.questionsAnswered}</p>
                    <p className="text-2xl font-bold text-ink">{data.quizzes.totalQuestions}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">{sp.accuracy}</p>
                    <p className="text-2xl font-bold text-ink">{accuracy}%</p>
                  </div>
                </div>
                <div className="mt-5">
                  <div className="h-2.5 rounded-full bg-border/60 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${accuracy}%`, background: "var(--gradient-gold)" }} />
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="rounded-3xl border border-border/60 bg-card p-6">
                <div className="flex items-baseline justify-between mb-5">
                  <h2 className="text-lg font-bold text-ink">{sp.progressTitle}</h2>
                  <span className="text-xs text-muted-foreground">{sp.progressSub}</span>
                </div>
                <Timeline data={data.timeline} />
              </div>
            </div>

            {/* Mastery by topic */}
            <div className="rounded-3xl border border-border/60 bg-card p-6 mb-6">
              <div className="flex items-baseline justify-between mb-1">
                <h2 className="text-lg font-bold text-ink">{sp.masteryTitle}</h2>
              </div>
              <p className="text-xs text-muted-foreground mb-5">{sp.masterySub}</p>
              {data.topics.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">{sp.masteryEmpty}</p>
              ) : (
                <div className="space-y-4">
                  {data.topics.map((tp) => (
                    <div key={tp.topic}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-ink">{tp.topic}</span>
                        <span className="text-xs text-muted-foreground">
                          {tp.masteryLevel}% · {sp.masteryQuestions(tp.questionsAttempted)}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-border/60 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${tp.masteryLevel}%`, background: "var(--gradient-gold)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent quizzes */}
            <div className="rounded-3xl border border-border/60 bg-card p-6">
              <h2 className="text-lg font-bold text-ink mb-5">{sp.recentTitle}</h2>
              {data.recentQuizzes.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">{sp.recentEmpty}</p>
              ) : (
                <div className="space-y-3">
                  {data.recentQuizzes.map((q) => (
                    <div key={q.id} className="flex items-center justify-between gap-4 p-3.5 rounded-2xl border border-border/50" style={{ background: "color-mix(in oklab,var(--gold) 3%,var(--card))" }}>
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[var(--gold-deep)] flex-shrink-0"><MedalIcon className="w-5 h-5" /></span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-ink truncate">{q.topic ?? sp.generalTopic}</p>
                          <p className="text-xs text-muted-foreground">
                            {sp.recentRatio(q.correctAnswers, q.totalQuestions)} · {new Date(q.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <span className="text-lg font-bold gold-text flex-shrink-0">{sp.recentScore(q.scorePercent)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
