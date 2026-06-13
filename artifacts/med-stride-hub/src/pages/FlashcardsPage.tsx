import { useState, useEffect, useCallback } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getToken } from "@/lib/auth/AuthContext";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { SparkleIcon, FlashcardIcon } from "@/components/ToolIcons";

interface Deck { id: number; title: string; description?: string; topic?: string; color?: string; card_count: number; }
interface Card { id: number; front: string; back: string; hint?: string; difficulty: number; next_review: string; }

const DECK_COLORS = [
  { id: "gold", label: "Gold", value: "var(--gradient-gold)" },
  { id: "blue", label: "Blue", value: "linear-gradient(135deg,#3b82f6,#1d4ed8)" },
  { id: "green", label: "Green", value: "linear-gradient(135deg,#10b981,#065f46)" },
  { id: "purple", label: "Purple", value: "linear-gradient(135deg,#8b5cf6,#6d28d9)" },
  { id: "red", label: "Red", value: "linear-gradient(135deg,#ef4444,#b91c1c)" },
];

function colorValue(c: string | undefined) {
  return DECK_COLORS.find((d) => d.id === (c ?? "gold"))?.value ?? "var(--gradient-gold)";
}

/* ── Study mode ─────────────────────────────────────────── */
function StudyMode({ deck, cards, onExit }: { deck: Deck; cards: Card[]; onExit: () => void }) {
  const { t } = useI18n();
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);
  const [results, setResults] = useState({ easy: 0, good: 0, hard: 0 });

  async function review(quality: 0 | 1 | 2) {
    const label = quality === 2 ? "easy" : quality === 1 ? "good" : "hard";
    setResults((r) => ({ ...r, [label]: r[label as keyof typeof r] + 1 }));
    await fetch(`/api/flashcards/cards/${cards[idx].id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ quality }),
    }).catch(() => {});
    if (idx + 1 >= cards.length) { setDone(true); return; }
    setIdx((i) => i + 1);
    setFlipped(false);
  }

  if (done) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-[var(--beige)] text-[var(--gold-deep)]">
            <SparkleIcon className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-bold text-ink mb-2">{t.flashcards.sessionComplete}</h2>
          <p className="text-muted-foreground mb-6">{t.flashcards.cardsReviewed(cards.length)}</p>
          <div className="grid grid-cols-3 gap-3 mb-8">
            {[{ label: t.flashcards.easy, count: results.easy, color: "#10b981" }, { label: t.flashcards.good, count: results.good, color: "var(--gold)" }, { label: t.flashcards.hard, count: results.hard, color: "#ef4444" }].map((r) => (
              <div key={r.label} className="rounded-2xl border border-border/60 bg-card p-4 text-center">
                <p className="text-2xl font-bold" style={{ color: r.color }}>{r.count}</p>
                <p className="text-xs text-muted-foreground">{r.label}</p>
              </div>
            ))}
          </div>
          <button onClick={onExit} className="px-6 py-3 rounded-xl text-white font-semibold" style={{ background: "var(--gradient-gold)" }}>
            {t.flashcards.backToDecks}
          </button>
        </div>
      </div>
    );
  }

  const card = cards[idx];
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="sticky top-0 z-10 glass border-b border-border/60 px-5 h-14 flex items-center justify-between">
        <button onClick={onExit} className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
            <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {deck.title}
        </button>
        <span className="text-sm text-muted-foreground">{idx + 1} / {cards.length}</span>
      </div>
      {/* Progress */}
      <div className="h-1 bg-border/50" style={{ background: `linear-gradient(to right, var(--gold) ${(idx / cards.length) * 100}%, var(--border) 0%)` }} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Card */}
        <div onClick={() => setFlipped((f) => !f)}
          className="w-full max-w-lg rounded-3xl border border-border/60 bg-card shadow-xl p-8 text-center cursor-pointer hover:shadow-2xl transition-shadow min-h-[220px] flex flex-col items-center justify-center gap-4">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{flipped ? t.flashcards.answer : t.flashcards.question}</p>
          <p className="text-xl font-semibold text-ink leading-relaxed">{flipped ? card.back : card.front}</p>
          {!flipped && card.hint && <p className="text-sm text-muted-foreground italic">{t.flashcards.hint(card.hint)}</p>}
          {!flipped && <p className="text-xs text-muted-foreground mt-4 opacity-60">{t.flashcards.tapReveal}</p>}
        </div>

        {/* Rating buttons */}
        {flipped && (
          <div className="flex gap-3 mt-6">
            <button onClick={() => review(0)} className="flex-1 px-5 py-3 rounded-2xl text-sm font-semibold border-2 border-red-300 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
              {t.flashcards.hardBtn}
            </button>
            <button onClick={() => review(1)} className="flex-1 px-5 py-3 rounded-2xl text-sm font-semibold border-2 border-[var(--gold-soft)] text-[var(--gold-deep)] hover:bg-[var(--beige)] transition-colors">
              {t.flashcards.goodBtn}
            </button>
            <button onClick={() => review(2)} className="flex-1 px-5 py-3 rounded-2xl text-sm font-semibold border-2 border-green-300 text-green-600 hover:bg-green-50 dark:hover:bg-green-950/30 transition-colors">
              {t.flashcards.easyBtn}
            </button>
          </div>
        )}
        {!flipped && <p className="text-xs text-muted-foreground mt-4">{t.flashcards.rateHint}</p>}
      </div>
    </div>
  );
}

/* ── Main flashcards page ───────────────────────────────── */
export function FlashcardsPage() {
  const { t } = useI18n();
  const [decks, setDecks] = useState<Deck[]>([]);
  const [studyDeck, setStudyDeck] = useState<{ deck: Deck; cards: Card[] } | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newColor, setNewColor] = useState("gold");
  const [creating, setCreating] = useState(false);

  const loadDecks = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/flashcards/decks", { headers: { Authorization: `Bearer ${getToken()}` } });
      if (r.ok) setDecks(await r.json());
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { loadDecks(); }, [loadDecks]);

  async function createDeck(e: React.FormEvent) {
    e.preventDefault(); setCreating(true);
    try {
      const r = await fetch("/api/flashcards/decks", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ title: newTitle, description: newDesc, color: newColor }),
      });
      if (r.ok) { setShowCreate(false); setNewTitle(""); setNewDesc(""); await loadDecks(); }
    } finally { setCreating(false); }
  }

  async function openDeck(deck: Deck) {
    const r = await fetch(`/api/flashcards/decks/${deck.id}/cards`, { headers: { Authorization: `Bearer ${getToken()}` } });
    if (r.ok) { const cards = await r.json(); setStudyDeck({ deck, cards }); }
  }

  async function deleteDeck(id: number) {
    if (!confirm(t.flashcards.deleteConfirm)) return;
    await fetch(`/api/flashcards/decks/${id}`, { method: "DELETE", headers: { Authorization: `Bearer ${getToken()}` } });
    await loadDecks();
  }

  if (studyDeck) return <StudyMode deck={studyDeck.deck} cards={studyDeck.cards} onExit={() => { setStudyDeck(null); loadDecks(); }} />;

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-5 lg:px-10 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-ink">{t.flashcards.title}</h1>
            <p className="text-muted-foreground mt-1">{t.flashcards.subtitle}</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold" style={{ background: "var(--gradient-gold)" }}>
            {t.flashcards.newDeck}
          </button>
        </div>

        {loading && <div className="text-center py-16 text-muted-foreground">{t.flashcards.loading}</div>}

        {!loading && decks.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-[var(--beige)] text-[var(--gold-deep)]">
              <FlashcardIcon className="w-9 h-9" />
            </div>
            <h2 className="text-xl font-bold text-ink mb-2">{t.flashcards.emptyTitle}</h2>
            <p className="text-muted-foreground mb-6">{t.flashcards.emptyBody}</p>
            <button onClick={() => setShowCreate(true)} className="px-6 py-3 rounded-xl text-white font-semibold" style={{ background: "var(--gradient-gold)" }}>
              {t.flashcards.createFirst}
            </button>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {decks.map((deck) => (
            <div key={deck.id} className="group rounded-3xl border border-border/60 bg-card overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
              <div className="h-2" style={{ background: colorValue(deck.color) }} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white" style={{ background: colorValue(deck.color) }}>
                    <FlashcardIcon className="w-6 h-6" />
                  </div>
                  <button onClick={() => deleteDeck(deck.id)} className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-500 transition-all p-1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
                      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
                <h3 className="font-bold text-ink text-lg mb-1">{deck.title}</h3>
                {deck.description && <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{deck.description}</p>}
                <p className="text-xs text-muted-foreground mb-4">{t.flashcards.cardsCount(deck.card_count)}</p>
                <button onClick={() => openDeck(deck)} disabled={deck.card_count === 0}
                  className="w-full py-2.5 rounded-xl text-sm font-semibold text-white disabled:opacity-40 transition-all hover:opacity-90"
                  style={{ background: colorValue(deck.color) }}>
                  {deck.card_count === 0 ? t.flashcards.noCards : t.flashcards.studyCards(deck.card_count)}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Create deck modal */}
        {showCreate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-foreground/20 backdrop-blur-sm">
            <div className="bg-card rounded-3xl shadow-2xl p-8 w-full max-w-md">
              <h2 className="text-xl font-bold text-ink mb-5">{t.flashcards.modalTitle}</h2>
              <form onSubmit={createDeck} className="space-y-4">
                <input required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder={t.flashcards.titlePlaceholder}
                  className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)]" />
                <textarea value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder={t.flashcards.descPlaceholder} rows={2}
                  className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:border-[var(--gold-soft)]" />
                <div>
                  <p className="text-sm font-medium mb-2">{t.flashcards.color}</p>
                  <div className="flex gap-2">
                    {DECK_COLORS.map((c) => (
                      <button key={c.id} type="button" onClick={() => setNewColor(c.id)}
                        className={`w-8 h-8 rounded-full transition-all ${newColor === c.id ? "ring-2 ring-offset-2 ring-foreground scale-110" : ""}`}
                        style={{ background: c.value }} title={c.label} />
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-xl border border-border/60 text-sm font-medium">{t.flashcards.cancel}</button>
                  <button type="submit" disabled={creating} className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-60" style={{ background: "var(--gradient-gold)" }}>
                    {creating ? t.flashcards.creating : t.flashcards.createDeck}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
