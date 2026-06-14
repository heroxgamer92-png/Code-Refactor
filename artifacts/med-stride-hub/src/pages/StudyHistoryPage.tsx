import { useState, useEffect } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { ClockIcon, StudyFlowIcon } from "@/components/ToolIcons";
import { fetchStudyHistory, type StudySession } from "@/lib/ai/aiTools";

function Spinner() {
  return (
    <svg className="w-8 h-8 animate-spin text-[var(--gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}

function scoreColor(pct: number): string {
  if (pct >= 80) return "#10b981";
  if (pct >= 50) return "#d97706";
  return "#ef4444";
}

function formatWhen(iso: string, locale: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(locale === "ar" ? "ar" : "en", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function StudyHistoryPage() {
  const { t, locale } = useI18n();
  const h = t.studyHistory;
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setSessions(await fetchStudyHistory(50));
      } catch (err) {
        setError(err instanceof Error && err.message === "connection" ? h.errConn : h.errFailed);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const totalQuestions = sessions.reduce((sum, s) => sum + s.totalQuestions, 0);
  const avgScore =
    sessions.length > 0
      ? Math.round(sessions.reduce((sum, s) => sum + s.scorePercent, 0) / sessions.length)
      : 0;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <GoldBackdrop />
      <SiteHeader />

      <main className="max-w-5xl mx-auto px-4 sm:px-5 lg:px-10 py-10 lg:py-14">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <ClockIcon className="w-8 h-8 text-[var(--gold-deep)]" />
            <h1 className="text-3xl md:text-4xl font-bold text-ink">
              {h.titleLead} <span style={{ color: "var(--gold-deep)" }}>{h.titleAccent}</span>
            </h1>
          </div>
          <p className="text-muted-foreground mt-2 max-w-2xl">{h.subtitle}</p>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Spinner />
            <p className="text-sm text-muted-foreground">{h.loading}</p>
          </div>
        )}

        {!loading && error && <div className="text-sm text-red-500 mb-6">{error}</div>}

        {!loading && !error && sessions.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[var(--gold-soft)] bg-card/50 p-10 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white" style={{ background: "var(--gradient-gold)" }}>
                <ClockIcon className="w-7 h-7" />
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">{h.empty}</p>
            <Link href="/study-flow" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold shadow-sm" style={{ background: "var(--gradient-gold)" }}>
              <StudyFlowIcon className="w-4 h-4" /> {h.startStudying}
            </Link>
          </div>
        )}

        {!loading && !error && sessions.length > 0 && (
          <>
            {/* Summary */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-8">
              {[
                { label: h.summarySessions, value: String(sessions.length) },
                { label: h.summaryAvg, value: `${avgScore}%` },
                { label: h.summaryQuestions, value: String(totalQuestions) },
              ].map((card) => (
                <div key={card.label} className="rounded-2xl border border-[var(--gold-soft)]/60 bg-card p-4 sm:p-5 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-ink">{card.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{card.label}</div>
                </div>
              ))}
            </div>

            {/* Sessions list */}
            <div className="rounded-3xl border border-[var(--gold-soft)]/60 bg-card overflow-hidden">
              <div className="hidden sm:grid grid-cols-[2fr_1fr_1fr_1.4fr] gap-3 px-5 py-3 border-b border-border/60 text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                <span>{h.colTopic}</span>
                <span className="text-center">{h.colScore}</span>
                <span className="text-center">{h.colQuestions}</span>
                <span className="text-end">{h.colWhen}</span>
              </div>
              <ul>
                {sessions.map((s) => (
                  <li
                    key={s.id}
                    className="grid grid-cols-2 sm:grid-cols-[2fr_1fr_1fr_1.4fr] gap-x-3 gap-y-2 px-5 py-4 border-b border-border/40 last:border-b-0 items-center"
                  >
                    <span className="col-span-2 sm:col-span-1 font-medium text-ink truncate">
                      {s.topic || h.untitled}
                    </span>
                    <span className="text-start sm:text-center font-semibold" style={{ color: scoreColor(s.scorePercent) }}>
                      {s.scorePercent}%
                    </span>
                    <span className="text-end sm:text-center text-sm text-muted-foreground">
                      {h.questionsShort(s.correctAnswers, s.totalQuestions)}
                    </span>
                    <span className="col-span-2 sm:col-span-1 text-start sm:text-end text-xs text-muted-foreground">
                      {formatWhen(s.createdAt, locale)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
