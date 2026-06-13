import { useState, useRef, useEffect, useCallback } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { useAuth, getToken } from "@/lib/auth/AuthContext";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";
import {
  ForumIcon, QuizIcon, MicroscopeIcon, ClinicalIcon, AIAssistantIcon,
  BotIcon, ProfileIcon, StethoscopeIcon,
} from "@/components/ToolIcons";

interface Message { role: "user" | "assistant"; content: string; }

type ModeId = "chat" | "quiz" | "explain" | "clinical" | "mnemonic";

const MODES: Array<{ id: ModeId; icon: React.ReactNode }> = [
  { id: "chat", icon: <ForumIcon className="w-4 h-4" /> },
  { id: "quiz", icon: <QuizIcon className="w-4 h-4" /> },
  { id: "explain", icon: <MicroscopeIcon className="w-4 h-4" /> },
  { id: "clinical", icon: <ClinicalIcon className="w-4 h-4" /> },
  { id: "mnemonic", icon: <AIAssistantIcon className="w-4 h-4" /> },
];

function MessageBubble({ msg }: { msg: Message }) {
  const isUser = msg.role === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white flex-shrink-0 mt-0.5" style={{ background: "var(--gradient-gold)" }}>
          <BotIcon className="w-5 h-5" />
        </div>
      )}
      <div
        className={`max-w-[80%] md:max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "text-white rounded-tr-sm"
            : "bg-card border border-border/60 text-foreground rounded-tl-sm"
        }`}
        style={isUser ? { background: "var(--gradient-gold)" } : undefined}
      >
        <div className="whitespace-pre-wrap">{msg.content || <span className="inline-block w-2 h-4 bg-current rounded opacity-70 animate-pulse" />}</div>
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0 mt-0.5">
          <ProfileIcon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}

export function AIAssistantPage() {
  const { t } = useI18n();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [activeModeId, setActiveModeId] = useState<ModeId>("chat");
  const activePrompt = t.aiAssistant.modes[activeModeId].prompt;
  const chatRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || streaming) return;
    const final = content.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: final }, { role: "assistant", content: "" }]);
    setStreaming(true);

    try {
      const resp = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ message: final, history: messages.slice(-20) }),
      });
      if (!resp.body) throw new Error("No stream");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";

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
            if (data.done) break;
            if (data.content) {
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                return [...prev.slice(0, -1), { ...last, content: last.content + data.content }];
              });
            }
          } catch {}
        }
      }
    } catch {
      setMessages((prev) => [...prev.slice(0, -1), { role: "assistant", content: t.aiAssistant.error }]);
    } finally {
      setStreaming(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [streaming, messages, t]);

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  }

  function useSuggestion(s: string) { setInput(s); inputRef.current?.focus(); }

  return (
    <div className="h-screen bg-background flex flex-col overflow-hidden">
      <GoldBackdrop />
      <SiteHeader />

      <div className="flex-1 flex flex-col overflow-hidden max-w-4xl mx-auto w-full px-4 pt-4 pb-4 gap-3">
        {/* Mode selector */}
        <div className="flex gap-2 overflow-x-auto pb-1 flex-shrink-0">
          {MODES.map((m) => (
            <button key={m.id} onClick={() => setActiveModeId(m.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium flex-shrink-0 transition-all ${
                activeModeId === m.id
                  ? "text-white"
                  : "bg-card border border-border/60 text-muted-foreground hover:text-foreground"
              }`}
              style={activeModeId === m.id ? { background: "var(--gradient-gold)" } : undefined}
            >
              <span className="flex items-center gap-1.5">{m.icon} {t.aiAssistant.modes[m.id].label}</span>
            </button>
          ))}
        </div>

        {/* Chat area */}
        <div ref={chatRef} className="flex-1 overflow-y-auto rounded-2xl border border-border/60 bg-card/50 p-4 space-y-4 min-h-0">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-8">
              <div className="w-16 h-16 mb-4 rounded-2xl flex items-center justify-center bg-[var(--beige)] text-[var(--gold-deep)]">
                <StethoscopeIcon className="w-9 h-9" />
              </div>
              <h2 className="text-xl font-bold text-ink mb-2">{t.aiAssistant.emptyTitle}</h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-sm">
                {t.aiAssistant.emptyBody}
              </p>
              <div className="grid sm:grid-cols-2 gap-2 w-full max-w-lg">
                {t.aiAssistant.suggestions.map((s) => (
                  <button key={s} onClick={() => useSuggestion(s)}
                    className="text-xs text-start px-3 py-2.5 rounded-xl border border-border/60 bg-background hover:border-[var(--gold-soft)] hover:bg-accent/50 transition-colors text-foreground/80">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((msg, i) => <MessageBubble key={i} msg={msg} />)}
        </div>

        {/* Input */}
        <div className="flex-shrink-0 relative">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={activePrompt || t.aiAssistant.placeholder}
            rows={2}
            disabled={streaming}
            className="w-full rounded-2xl border border-border/60 bg-card px-4 pt-3 pb-10 text-sm resize-none focus:outline-none focus:border-[var(--gold-soft)] transition-colors disabled:opacity-60"
          />
          <button
            onClick={() => sendMessage(activePrompt ? activePrompt + input : input)}
            disabled={!input.trim() || streaming}
            className="absolute bottom-3 end-3 h-8 px-4 rounded-xl text-white text-xs font-semibold disabled:opacity-40 transition-all hover:scale-[1.03]"
            style={{ background: "var(--gradient-gold)" }}
          >
            {streaming ? "…" : t.aiAssistant.send}
          </button>
          {messages.length > 0 && (
            <button onClick={() => setMessages([])}
              className="absolute bottom-3 start-3 text-xs text-muted-foreground hover:text-foreground transition-colors">
              {t.aiAssistant.clearChat}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
