import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { PremiumGate } from "@/components/PremiumGate";
import { StudyTwinIcon } from "@/components/ToolIcons";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { getToken } from "@/lib/auth/AuthContext";
import { logLearningEvent } from "@/lib/ai/aiTools";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function Spinner() {
  return (
    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" strokeOpacity="0.2" />
      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
    </svg>
  );
}

export function StudyTwinPage() {
  const { t } = useI18n();
  const tp = t.studyTwin;

  const [subject, setSubject] = useState("");
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, streaming]);

  async function stream(message: string, history: ChatMessage[]) {
    setStreaming(true); setError("");
    setMessages([...history, { role: "assistant", content: "" }]);
    try {
      const resp = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}) },
        body: JSON.stringify({ message, history }),
      });
      if (!resp.ok || !resp.body) throw new Error("failed");
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const parts = buf.split("\n\n");
        buf = parts.pop() ?? "";
        for (const part of parts) {
          if (!part.startsWith("data: ")) continue;
          try {
            const data = JSON.parse(part.slice(6));
            if (data.content) {
              acc += data.content;
              setMessages([...history, { role: "assistant", content: acc }]);
            }
          } catch { /* ignore */ }
        }
      }
      if (!acc) setError(tp.errFailed);
    } catch {
      setError(tp.errConnection);
      setMessages(history);
    } finally {
      setStreaming(false);
    }
  }

  async function start() {
    const subj = subject.trim();
    if (!subj || streaming) return;
    setStarted(true);
    logLearningEvent("study_twin", { subject: subj });
    const prompt =
      `Act as my Study Twin — a Socratic study partner for the subject: ${subj}. ` +
      `Quiz me with one challenging question at a time. After each of my answers, give brief feedback ` +
      `(what was right, what was missing), then ask the next, progressively harder question. ` +
      `Keep your turns concise. Start now with a short greeting and your first question.`;
    await stream(prompt, []);
  }

  async function send() {
    const text = input.trim();
    if (!text || streaming) return;
    setInput("");
    await stream(text, [...messages, { role: "user", content: text }]);
  }

  function end() {
    setStarted(false); setMessages([]); setInput(""); setError(""); setSubject("");
  }

  const lastIsEmptyAssistant =
    streaming && messages.length > 0 && messages[messages.length - 1].role === "assistant" && messages[messages.length - 1].content === "";

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-14">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center" style={{ background: "color-mix(in oklab,var(--gold) 15%,var(--beige))" }}>
              <StudyTwinIcon className="w-10 h-10 text-[var(--gold-deep)]" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            {tp.titleLead}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {tp.titleAccent}
            </span>
          </h1>
          <p className="text-lg text-foreground/60 max-w-xl mx-auto leading-relaxed">{tp.subtitle}</p>
        </div>

        <PremiumGate toolName={`${tp.titleLead} ${tp.titleAccent}`}>
          {!started ? (
            <div className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 card-shadow">
              <label className="text-sm font-semibold text-ink block mb-2">{tp.subjectLabel}</label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") start(); }}
                placeholder={tp.subjectPlaceholder}
                className="w-full rounded-xl border border-border/70 bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors mb-4"
              />
              <button
                onClick={start}
                disabled={!subject.trim()}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:scale-[1.01]"
                style={{ background: "var(--gradient-gold)" }}
              >
                {tp.startBtn}
              </button>
              <p className="text-xs text-muted-foreground mt-3">{tp.introTip}</p>
            </div>
          ) : (
            <div className="rounded-3xl border border-border/60 bg-card card-shadow flex flex-col" style={{ height: "min(70vh, 560px)" }}>
              <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-white" style={{ background: m.role === "user" ? "color-mix(in oklab,var(--gold-deep) 70%, #000)" : "var(--gradient-gold)" }}>
                      {m.role === "user" ? tp.meAvatar : tp.aiAvatar}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "bg-[var(--beige)] text-ink" : "bg-muted/50 text-foreground/90"}`}>
                      {m.content || (lastIsEmptyAssistant && i === messages.length - 1 ? <span className="inline-flex items-center gap-1.5 text-muted-foreground"><Spinner /> {tp.thinking}</span> : m.content)}
                    </div>
                  </div>
                ))}
                {error && <p className="text-sm text-red-600 dark:text-red-400 text-center">{error}</p>}
              </div>
              <div className="border-t border-border/50 p-3 flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                  disabled={streaming}
                  placeholder={tp.inputPlaceholder}
                  className="flex-1 rounded-xl border border-border/70 bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors disabled:opacity-60"
                />
                <button
                  onClick={send}
                  disabled={streaming || !input.trim()}
                  className="px-5 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all"
                  style={{ background: "var(--gradient-gold)" }}
                >
                  {tp.send}
                </button>
              </div>
            </div>
          )}

          {started && (
            <div className="text-center mt-4">
              <button onClick={end} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {tp.endSession}
              </button>
            </div>
          )}
        </PremiumGate>
      </main>
      <SiteFooter />
    </div>
  );
}
