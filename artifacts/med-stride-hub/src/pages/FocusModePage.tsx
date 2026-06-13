import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { getToken } from "@/lib/auth/AuthContext";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { ECGLine } from "@/components/MedicalDecor";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { PlayIcon, PauseIcon, CloseIcon, ClockIcon, StarIcon, FocusIcon } from "@/components/ToolIcons";

type Mode = "work" | "break" | "longBreak";
const DURATIONS: Record<Mode, number> = { work: 25 * 60, break: 5 * 60, longBreak: 15 * 60 };
const MODE_COLORS: Record<Mode, string> = { work: "var(--gradient-gold)", break: "linear-gradient(135deg,#10b981,#065f46)", longBreak: "linear-gradient(135deg,#3b82f6,#1d4ed8)" };

function pad(n: number) { return String(n).padStart(2, "0"); }

export function FocusModePage() {
  const { t } = useI18n();
  const modeLabel = (m: Mode) => t.focus.modes[m];
  const [mode, setMode] = useState<Mode>("work");
  const [timeLeft, setTimeLeft] = useState(DURATIONS.work);
  const [running, setRunning] = useState(false);
  const [session, setSession] = useState(0);
  const [taskInput, setTaskInput] = useState("");
  const [currentTask, setCurrentTask] = useState("");
  const [fullscreen, setFullscreen] = useState(false);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [completedSessions, setCompletedSessions] = useState(0);
  const startTime = useRef<number | null>(null);

  const switchMode = useCallback((next: Mode) => {
    setMode(next);
    setTimeLeft(DURATIONS[next]);
    setRunning(false);
  }, []);

  useEffect(() => {
    if (!running) return;
    if (startTime.current === null) startTime.current = Date.now();
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          // Session ended
          clearInterval(id);
          setRunning(false);
          if (mode === "work") {
            const dur = Math.round((Date.now() - (startTime.current ?? Date.now())) / 60000);
            setTotalMinutes((m) => m + dur);
            setCompletedSessions((s) => s + 1);
            const newSession = session + 1;
            setSession(newSession);
            // Log study session
            fetch("/api/user/study-session", {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
              body: JSON.stringify({ sessionType: "pomodoro", durationMinutes: 25 }),
            }).catch(() => {});
            // Switch to break
            const next = newSession % 4 === 0 ? "longBreak" : "break";
            setTimeout(() => switchMode(next), 500);
          } else {
            setTimeout(() => switchMode("work"), 500);
          }
          startTime.current = null;
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, session, switchMode]);

  function toggle() {
    if (!running && mode === "work" && !currentTask && taskInput) setCurrentTask(taskInput);
    setRunning((r) => !r);
  }

  function reset() { setRunning(false); setTimeLeft(DURATIONS[mode]); startTime.current = null; }

  const minutes = pad(Math.floor(timeLeft / 60));
  const seconds = pad(timeLeft % 60);
  const totalSeconds = DURATIONS[mode];
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  // SVG circle
  const R = 90; const C = 2 * Math.PI * R;
  const strokeDash = C;
  const strokeOffset = C * (1 - progress / 100);

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
        <button onClick={() => setFullscreen(false)} className="absolute top-5 end-5 text-muted-foreground hover:text-foreground transition-colors">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
            <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3m10 0v-3a2 2 0 0 1 2-2h3" strokeLinecap="round" />
          </svg>
        </button>

        <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-8">{modeLabel(mode)}</p>

        {/* Timer circle */}
        <div className="relative w-56 h-56">
          <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
            <circle cx="100" cy="100" r={R} fill="none" stroke="var(--border)" strokeWidth="8" />
            <circle cx="100" cy="100" r={R} fill="none" strokeWidth="8"
              strokeDasharray={strokeDash} strokeDashoffset={strokeOffset}
              strokeLinecap="round"
              style={{ stroke: mode === "work" ? "oklch(0.78 0.11 80)" : mode === "break" ? "#10b981" : "#3b82f6", transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold text-ink font-display">{minutes}:{seconds}</span>
            <span className="text-xs text-muted-foreground mt-1">{currentTask || modeLabel(mode)}</span>
          </div>
        </div>

        <div className="flex gap-4 mt-10">
          <button onClick={reset} className="w-14 h-14 rounded-full border border-border/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-5 h-5">
              <path d="M1 4v6h6M23 20v-6h-6" /><path d="M20.5 9A9 9 0 0 0 5.6 5.6L1 10M23 14l-4.6 4.4A9 9 0 0 1 3.5 15" strokeLinecap="round" />
            </svg>
          </button>
          <button onClick={toggle}
            className="w-20 h-20 rounded-full text-white font-bold text-lg shadow-xl hover:scale-105 transition-transform"
            style={{ background: MODE_COLORS[mode] }}>
            {running ? <PauseIcon className="w-8 h-8 mx-auto" /> : <PlayIcon className="w-8 h-8 mx-auto" />}
          </button>
          <button onClick={() => setFullscreen(false)} className="w-14 h-14 rounded-full border border-border/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>
        {session > 0 && <p className="text-sm text-muted-foreground mt-8">{t.focus.sessionStats(completedSessions, totalMinutes)}</p>}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />

      <main className="max-w-2xl mx-auto px-5 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-ink mb-2">{t.focus.title}</h1>
          <p className="text-muted-foreground">{t.focus.subtitle}</p>
          <ECGLine className="w-32 h-5 text-[var(--gold)] opacity-60 mx-auto mt-4" />
        </div>

        {/* Mode tabs */}
        <div className="flex gap-2 justify-center mb-8">
          {(["work", "break", "longBreak"] as Mode[]).map((m) => (
            <button key={m} onClick={() => switchMode(m)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${mode === m ? "text-white" : "border border-border/60 text-muted-foreground hover:text-foreground"}`}
              style={mode === m ? { background: MODE_COLORS[m] } : undefined}>
              {modeLabel(m)}
            </button>
          ))}
        </div>

        {/* Timer display */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-64 h-64">
            <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
              <circle cx="100" cy="100" r={R} fill="none" stroke="var(--border)" strokeWidth="10" />
              <circle cx="100" cy="100" r={R} fill="none" strokeWidth="10"
                strokeDasharray={strokeDash} strokeDashoffset={strokeOffset} strokeLinecap="round"
                style={{ stroke: mode === "work" ? "oklch(0.78 0.11 80)" : mode === "break" ? "#10b981" : "#3b82f6", transition: running ? "stroke-dashoffset 1s linear" : "none" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-bold text-ink tracking-tight">{minutes}:{seconds}</span>
              <span className="text-sm text-muted-foreground mt-1">{modeLabel(mode)}</span>
            </div>
          </div>
        </div>

        {/* Task input */}
        <div className="mb-6">
          <input value={taskInput} onChange={(e) => setTaskInput(e.target.value)}
            placeholder={t.focus.taskPlaceholder}
            className="w-full h-11 rounded-xl border border-border/70 bg-card px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] text-center transition-colors"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button onClick={reset} className="w-12 h-12 rounded-full border border-border/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
              <path d="M1 4v6h6M20.5 9A9 9 0 0 0 5.6 5.6L1 10" strokeLinecap="round" />
            </svg>
          </button>
          <button onClick={toggle}
            className="w-20 h-20 rounded-full text-white font-bold shadow-xl hover:scale-105 transition-transform"
            style={{ background: MODE_COLORS[mode] }}>
            {running ? <PauseIcon className="w-9 h-9 mx-auto" /> : <PlayIcon className="w-9 h-9 mx-auto" />}
          </button>
          <button onClick={() => setFullscreen(true)} className="w-12 h-12 rounded-full border border-border/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Session stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: t.focus.statCompleted, value: completedSessions, icon: <FocusIcon className="w-5 h-5" /> },
            { label: t.focus.statMinutes, value: totalMinutes, icon: <ClockIcon className="w-5 h-5" /> },
            { label: t.focus.statXp, value: Math.min(totalMinutes, 100), icon: <StarIcon className="w-5 h-5" /> },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border/60 bg-card p-4 text-center">
              <div className="flex justify-center mb-1.5 text-[var(--gold-deep)]">{s.icon}</div>
              <p className="text-2xl font-bold gold-text">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="mt-10 rounded-2xl border border-[var(--gold-soft)]/40 bg-[var(--beige)]/50 p-5">
          <p className="font-medium text-ink text-sm mb-2">{t.focus.tipsTitle}</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• {t.focus.tip1}</li>
            <li>• {t.focus.tip2}</li>
            <li>• {t.focus.tip3}</li>
            <li>• {t.focus.tip4}</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
