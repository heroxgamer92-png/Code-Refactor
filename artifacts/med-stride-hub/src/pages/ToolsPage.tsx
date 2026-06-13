import { useState } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getToken } from "@/lib/auth/AuthContext";
import { ECGLine } from "@/components/MedicalDecor";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { Translations } from "@/lib/i18n/translations";
import {
  QuizIcon, TrueFalseIcon, FlashcardIcon, ClinicalIcon, EssayIcon, SummaryIcon,
  BotIcon, ClockIcon, ForumIcon, LightbulbIcon,
} from "@/components/ToolIcons";

type GenType = "mcq" | "truefalse" | "flashcards" | "clinical" | "essay" | "summary";

const GEN_TYPES: Array<{ id: GenType; icon: React.ReactNode }> = [
  { id: "mcq", icon: <QuizIcon className="w-5 h-5" /> },
  { id: "truefalse", icon: <TrueFalseIcon className="w-5 h-5" /> },
  { id: "flashcards", icon: <FlashcardIcon className="w-5 h-5" /> },
  { id: "clinical", icon: <ClinicalIcon className="w-5 h-5" /> },
  { id: "essay", icon: <EssayIcon className="w-5 h-5" /> },
  { id: "summary", icon: <SummaryIcon className="w-5 h-5" /> },
];

const DIFFICULTIES = ["easy", "medium", "hard"] as const;

function renderResult(type: GenType, result: Record<string, unknown>, t: Translations) {
  if (type === "mcq" && Array.isArray(result.questions)) {
    return (result.questions as Array<{ question: string; options: string[]; answer: string; explanation: string }>).map((q, i) => (
      <div key={i} className="rounded-2xl border border-border/60 bg-card p-5 mb-4">
        <p className="font-semibold text-ink mb-3">{i + 1}. {q.question}</p>
        <ul className="space-y-1.5 mb-3">
          {(q.options ?? []).map((opt, j) => (
            <li key={j} className={`text-sm px-3 py-2 rounded-xl ${opt.startsWith(q.answer) ? "bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 font-medium" : "bg-muted/50"}`}>{opt}</li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground border-t border-border/50 pt-2 mt-2 flex gap-1.5"><LightbulbIcon className="w-3.5 h-3.5 text-[var(--gold)] flex-shrink-0 mt-0.5" />{q.explanation}</p>
      </div>
    ));
  }
  if (type === "truefalse" && Array.isArray(result.questions)) {
    return (result.questions as Array<{ question: string; answer: boolean; explanation: string }>).map((q, i) => (
      <div key={i} className="rounded-2xl border border-border/60 bg-card p-5 mb-4">
        <p className="font-semibold text-ink mb-2">{i + 1}. {q.question}</p>
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${q.answer ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{q.answer ? t.tools.resTrue : t.tools.resFalse}</span>
        <p className="text-xs text-muted-foreground mt-2 flex gap-1.5"><LightbulbIcon className="w-3.5 h-3.5 text-[var(--gold)] flex-shrink-0 mt-0.5" />{q.explanation}</p>
      </div>
    ));
  }
  if (type === "flashcards" && Array.isArray(result.flashcards)) {
    return (result.flashcards as Array<{ front: string; back: string; hint?: string }>).map((f, i) => (
      <div key={i} className="rounded-2xl border border-border/60 bg-card p-5 mb-4">
        <p className="text-xs text-muted-foreground mb-1">{t.tools.resFront}</p>
        <p className="font-semibold text-ink mb-3">{f.front}</p>
        <div className="h-px bg-border/60 mb-3" />
        <p className="text-xs text-muted-foreground mb-1">{t.tools.resBack}</p>
        <p className="text-sm text-foreground/80">{f.back}</p>
        {f.hint && <p className="text-xs text-muted-foreground mt-2 flex gap-1.5"><LightbulbIcon className="w-3.5 h-3.5 text-[var(--gold)] flex-shrink-0 mt-0.5" />{f.hint}</p>}
      </div>
    ));
  }
  if (type === "summary" && result.summary) {
    const s = result as { summary: string; key_points?: string[]; mnemonics?: string[]; clinical_pearls?: string[] };
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-border/60 bg-card p-5">
          <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{t.tools.resSummary}</p>
          <p className="text-sm text-foreground/80 whitespace-pre-wrap">{s.summary}</p>
        </div>
        {s.key_points && s.key_points.length > 0 && (
          <div className="rounded-2xl border border-border/60 bg-card p-5">
            <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{t.tools.resKeyPoints}</p>
            <ul className="space-y-1">
              {s.key_points.map((p, i) => <li key={i} className="text-sm text-foreground/80 flex gap-2"><span className="text-[var(--gold)]">•</span>{p}</li>)}
            </ul>
          </div>
        )}
        {s.mnemonics && s.mnemonics.length > 0 && (
          <div className="rounded-2xl border border-[var(--gold-soft)]/50 bg-[var(--beige)]/50 p-5">
            <p className="text-xs font-semibold text-[var(--gold-deep)] uppercase tracking-wide mb-2">{t.tools.resMnemonics}</p>
            {s.mnemonics.map((m, i) => <p key={i} className="text-sm font-medium text-ink">{m}</p>)}
          </div>
        )}
        {s.clinical_pearls && s.clinical_pearls.length > 0 && (
          <div className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30 p-5">
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wide mb-2">{t.tools.resPearls}</p>
            {s.clinical_pearls.map((p, i) => <p key={i} className="text-sm text-blue-800 dark:text-blue-200">{p}</p>)}
          </div>
        )}
      </div>
    );
  }
  // Fallback for clinical + essay
  return (
    <pre className="text-xs bg-muted/50 rounded-xl p-4 overflow-x-auto whitespace-pre-wrap">
      {JSON.stringify(result, null, 2)}
    </pre>
  );
}

export function ToolsPage() {
  const { t } = useI18n();
  const [text, setText] = useState("");
  const [genType, setGenType] = useState<GenType>("mcq");
  const [count, setCount] = useState(10);
  const [difficulty, setDifficulty] = useState("medium");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState("");

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) { setError(t.tools.errEmpty); return; }
    setLoading(true); setError(""); setResult(null);
    try {
      const r = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ text, type: genType, count, difficulty }),
      });
      const data = await r.json();
      if (!r.ok) { setError(data.error ?? t.tools.errFailed); return; }
      setResult(data.result);
    } catch { setError(t.tools.errConnection); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />

      <main className="max-w-6xl mx-auto px-5 lg:px-10 py-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-ink mb-3">{t.tools.title}</h1>
          <ECGLine className="w-32 h-5 text-[var(--gold)] opacity-60 mx-auto mb-3" />
          <p className="text-muted-foreground max-w-xl mx-auto">{t.tools.subtitle}</p>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {[
            { label: t.tools.quick.aiChat, icon: <BotIcon className="w-6 h-6" />, href: "/ai-assistant" },
            { label: t.tools.quick.flashcards, icon: <FlashcardIcon className="w-6 h-6" />, href: "/flashcards" },
            { label: t.tools.quick.focusTimer, icon: <ClockIcon className="w-6 h-6" />, href: "/focus" },
            { label: t.tools.quick.community, icon: <ForumIcon className="w-6 h-6" />, href: "/forum" },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="rounded-2xl border border-border/60 bg-card p-4 text-center hover:shadow-md hover:-translate-y-0.5 transition-all group">
              <div className="flex justify-center mb-2 text-[var(--gold-deep)]">{link.icon}</div>
              <p className="text-xs font-semibold text-ink group-hover:text-[var(--gold-deep)] transition-colors">{link.label}</p>
            </Link>
          ))}
        </div>

        {/* Generator */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Config sidebar */}
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-2xl border border-border/60 bg-card p-5">
              <p className="text-sm font-semibold text-ink mb-4">{t.tools.genTypeHeading}</p>
              <div className="space-y-2">
                {GEN_TYPES.map((g) => (
                  <button key={g.id} type="button" onClick={() => setGenType(g.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-start text-sm transition-all ${genType === g.id ? "text-white" : "hover:bg-accent/60 text-foreground/80"}`}
                    style={genType === g.id ? { background: "var(--gradient-gold)" } : undefined}>
                    <span className="text-base">{g.icon}</span>
                    <div>
                      <p className="font-medium leading-tight">{t.tools.genTypes[g.id].label}</p>
                      <p className={`text-[0.67rem] leading-tight ${genType === g.id ? "opacity-80" : "text-muted-foreground"}`}>{t.tools.genTypes[g.id].desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-5 space-y-4">
              <div>
                <label className="text-sm font-semibold text-ink block mb-2">{t.tools.questions(count)}</label>
                <input type="range" min={1} max={30} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full accent-[oklch(0.78_0.11_80)]" />
              </div>
              <div>
                <label className="text-sm font-semibold text-ink block mb-2">{t.tools.difficultyHeading}</label>
                <div className="flex gap-2">
                  {DIFFICULTIES.map((d) => (
                    <button key={d} type="button" onClick={() => setDifficulty(d)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-medium transition-all ${difficulty === d ? "text-white" : "border border-border/60 text-muted-foreground"}`}
                      style={difficulty === d ? { background: "var(--gradient-gold)" } : undefined}>{t.tools.difficulty[d]}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main area */}
          <div className="lg:col-span-3 space-y-5">
            <form onSubmit={generate} className="rounded-2xl border border-border/60 bg-card p-5">
              <label className="text-sm font-semibold text-ink block mb-3">{t.tools.pasteLabel}</label>
              <textarea
                value={text} onChange={(e) => setText(e.target.value)}
                placeholder={t.tools.pastePlaceholder}
                rows={10}
                className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
              />
              <div className="flex items-center justify-between mt-3">
                <p className="text-xs text-muted-foreground">{t.tools.chars(text.length)}</p>
                <button type="submit" disabled={loading || !text.trim()}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:scale-[1.02]"
                  style={{ background: "var(--gradient-gold)" }}>
                  {loading ? (
                    <><svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" /></svg> {t.tools.generating}</>
                  ) : (
                    <>{t.tools.generate(t.tools.genTypes[genType].label)}</>
                  )}
                </button>
              </div>
            </form>

            {error && <div className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 px-4 py-3 text-sm text-red-600 dark:text-red-400">{error}</div>}

            {result && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-ink">{t.tools.results}</h3>
                  <button onClick={() => { setText(""); setResult(null); }} className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t.tools.clear}</button>
                </div>
                {renderResult(genType, result, t)}
              </div>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
