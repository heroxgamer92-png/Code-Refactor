import { useState, useEffect, useCallback } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useAuth, getToken } from "@/lib/auth/AuthContext";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { ThumbUpIcon, ForumIcon, PinIcon } from "@/components/ToolIcons";

type ForumT = ReturnType<typeof useI18n>["t"]["forum"];

interface Post {
  id: number; title: string; content: string; tags: string | null;
  upvotes: number; reply_count: number; is_pinned: boolean; created_at: string;
  author_name: string; author_email: string; author_role: string;
}
interface Reply {
  id: number; content: string; upvotes: number; created_at: string;
  author_name: string; author_role: string;
}

const FORUM_TAGS = ["Anatomy", "Physiology", "Pharmacology", "Pathology", "Microbiology", "Surgery", "Clinical", "Study Tips", "AI Tools", "General"];

function timeAgo(d: string, t: ForumT) {
  const diff = Date.now() - new Date(d).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return t.justNow;
  if (m < 60) return t.minutesAgo(m);
  const h = Math.floor(m / 60);
  if (h < 24) return t.hoursAgo(h);
  return t.daysAgo(Math.floor(h / 24));
}

function PostCard({ post, onClick }: { post: Post; onClick: () => void }) {
  const { t } = useI18n();
  const tags = post.tags?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];
  return (
    <div onClick={onClick} className="group rounded-2xl border border-border/60 bg-card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0" style={{ background: "var(--gradient-gold)" }}>
          {post.author_name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-foreground/70">{post.author_name}</span>
            {post.author_role === "owner" && <span className="text-[0.55rem] px-1.5 py-px rounded-full text-white" style={{ background: "var(--gradient-gold)" }}>{t.forum.owner}</span>}
            <span className="text-xs text-muted-foreground">· {timeAgo(post.created_at, t.forum)}</span>
          </div>
          <h3 className="font-semibold text-ink group-hover:text-[var(--gold-deep)] transition-colors mb-2">{post.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{post.content}</p>
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {tags.map((tag) => (
                <span key={tag} className="text-[0.65rem] px-2 py-0.5 rounded-full border border-[var(--gold-soft)]/50 text-[var(--gold-deep)]"
                  style={{ background: "color-mix(in oklab,var(--gold) 7%,var(--card))" }}>{t.forum.tags[tag] ?? tag}</span>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><ThumbUpIcon className="w-3.5 h-3.5" /> {post.upvotes}</span>
          <span className="flex items-center gap-1"><ForumIcon className="w-3.5 h-3.5" /> {post.reply_count}</span>
          {post.is_pinned && <PinIcon className="w-3.5 h-3.5 text-[var(--gold-deep)]" />}
        </div>
      </div>
    </div>
  );
}

function PostDetail({ post, onBack }: { post: Post; onBack: () => void }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [replies, setReplies] = useState<Reply[]>([]);
  const [loading, setLoading] = useState(true);
  const [newReply, setNewReply] = useState("");
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    (async () => {
      const r = await fetch(`/api/forum/${post.id}`);
      if (r.ok) { const d = await r.json(); setReplies(d.replies); }
      setLoading(false);
    })();
  }, [post.id]);

  async function upvote() {
    await fetch(`/api/forum/${post.id}/upvote`, { method: "POST", headers: { Authorization: `Bearer ${getToken()}` } });
  }

  async function submitReply(e: React.FormEvent) {
    e.preventDefault(); if (!newReply.trim()) return;
    setPosting(true);
    const r = await fetch(`/api/forum/${post.id}/replies`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ content: newReply }),
    });
    if (r.ok) { const reply = await r.json(); setReplies((prev) => [...prev, { ...reply, author_name: user?.name ?? "You", author_role: user?.role ?? "user" }]); setNewReply(""); }
    setPosting(false);
  }

  return (
    <div>
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
          <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {t.forum.backToForum}
      </button>
      <div className="rounded-2xl border border-border/60 bg-card p-6 mb-6">
        <h1 className="text-2xl font-bold text-ink mb-3">{post.title}</h1>
        <p className="text-foreground/80 leading-relaxed whitespace-pre-wrap mb-4">{post.content}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{post.author_name}</span>
          <span>· {timeAgo(post.created_at, t.forum)}</span>
          <button onClick={upvote} className="flex items-center gap-1.5 hover:text-[var(--gold-deep)] transition-colors"><ThumbUpIcon className="w-4 h-4" /> {post.upvotes}</button>
        </div>
      </div>

      <h2 className="font-semibold text-ink mb-4">{t.forum.replies(replies.length)}</h2>
      {loading ? <p className="text-muted-foreground">{t.forum.loading}</p> : (
        <div className="space-y-4 mb-6">
          {replies.map((r) => (
            <div key={r.id} className="rounded-xl border border-border/50 bg-card/70 p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--gradient-gold)" }}>
                  {r.author_name.charAt(0)}
                </div>
                <span className="text-xs font-medium">{r.author_name}</span>
                {r.author_role === "owner" && <span className="text-[0.55rem] px-1.5 py-px rounded-full text-white" style={{ background: "var(--gradient-gold)" }}>{t.forum.owner}</span>}
                <span className="text-xs text-muted-foreground">· {timeAgo(r.created_at, t.forum)}</span>
              </div>
              <p className="text-sm text-foreground/80 whitespace-pre-wrap">{r.content}</p>
            </div>
          ))}
        </div>
      )}

      {user ? (
        <form onSubmit={submitReply} className="flex gap-3">
          <textarea value={newReply} onChange={(e) => setNewReply(e.target.value)} placeholder={t.forum.replyPlaceholder} rows={3}
            className="flex-1 rounded-xl border border-border/70 bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:border-[var(--gold-soft)]" />
          <button type="submit" disabled={posting || !newReply.trim()} className="self-end px-5 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50" style={{ background: "var(--gradient-gold)" }}>
            {posting ? "…" : t.forum.reply}
          </button>
        </form>
      ) : (
        <p className="text-sm text-muted-foreground">{t.forum.signInToReply}</p>
      )}
    </div>
  );
}

export function ForumPage() {
  const { user } = useAuth();
  const { t } = useI18n();
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newTags, setNewTags] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);
  const [activeTag, setActiveTag] = useState("");

  const loadPosts = useCallback(async () => {
    setLoading(true);
    const url = activeTag ? `/api/forum?tag=${encodeURIComponent(activeTag)}` : "/api/forum";
    const r = await fetch(url);
    if (r.ok) { const d = await r.json(); setPosts(d.posts); }
    setLoading(false);
  }, [activeTag]);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  async function createPost(e: React.FormEvent) {
    e.preventDefault(); setCreating(true);
    const r = await fetch("/api/forum", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ title: newTitle, content: newContent, tags: newTags.join(", ") }),
    });
    if (r.ok) { setShowCreate(false); setNewTitle(""); setNewContent(""); setNewTags([]); await loadPosts(); }
    setCreating(false);
  }

  if (selectedPost) return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop /><SiteHeader />
      <main className="max-w-3xl mx-auto px-5 py-10">
        <PostDetail post={selectedPost} onBack={() => setSelectedPost(null)} />
      </main>
      <SiteFooter />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-5 py-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-ink">{t.forum.title}</h1>
            <p className="text-muted-foreground mt-1">{t.forum.subtitle}</p>
          </div>
          {user && <button onClick={() => setShowCreate(true)} className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm" style={{ background: "var(--gradient-gold)" }}>{t.forum.newPost}</button>}
        </div>

        {/* Tag filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          <button onClick={() => setActiveTag("")} className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${!activeTag ? "text-white" : "border border-border/60 text-muted-foreground hover:text-foreground"}`}
            style={!activeTag ? { background: "var(--gradient-gold)" } : undefined}>{t.forum.all}</button>
          {FORUM_TAGS.map((tag) => (
            <button key={tag} onClick={() => setActiveTag(tag === activeTag ? "" : tag)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${activeTag === tag ? "text-white" : "border border-border/60 text-muted-foreground hover:text-foreground"}`}
              style={activeTag === tag ? { background: "var(--gradient-gold)" } : undefined}>{t.forum.tags[tag] ?? tag}</button>
          ))}
        </div>

        {loading && <div className="text-center py-16 text-muted-foreground">{t.forum.loading}</div>}

        {!loading && posts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-14 h-14 mx-auto mb-3 rounded-2xl flex items-center justify-center bg-[var(--beige)] text-[var(--gold-deep)]">
              <ForumIcon className="w-7 h-7" />
            </div>
            <p className="text-ink font-semibold mb-2">{t.forum.noPostsTitle}</p>
            <p className="text-muted-foreground text-sm">{t.forum.noPostsBody}</p>
          </div>
        )}

        <div className="space-y-4">
          {posts.map((post) => <PostCard key={post.id} post={post} onClick={() => setSelectedPost(post)} />)}
        </div>

        {showCreate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-foreground/20 backdrop-blur-sm">
            <div className="bg-card rounded-3xl shadow-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold text-ink mb-5">{t.forum.createPost}</h2>
              <form onSubmit={createPost} className="space-y-4">
                <input required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder={t.forum.postTitlePlaceholder}
                  className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)]" />
                <textarea required value={newContent} onChange={(e) => setNewContent(e.target.value)} placeholder={t.forum.postContentPlaceholder} rows={5}
                  className="w-full rounded-xl border border-border/70 bg-background px-4 py-3 text-sm resize-none focus:outline-none focus:border-[var(--gold-soft)]" />
                <div>
                  <p className="text-sm font-medium mb-2">{t.forum.tagsLabel}</p>
                  <div className="flex flex-wrap gap-2">
                    {FORUM_TAGS.map((tag) => (
                      <button key={tag} type="button"
                        onClick={() => setNewTags((prev) => prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag])}
                        className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${newTags.includes(tag) ? "text-white" : "border border-border/60 text-muted-foreground"}`}
                        style={newTags.includes(tag) ? { background: "var(--gradient-gold)" } : undefined}>{t.forum.tags[tag] ?? tag}</button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowCreate(false)} className="flex-1 py-2.5 rounded-xl border border-border/60 text-sm font-medium">{t.forum.cancel}</button>
                  <button type="submit" disabled={creating} className="flex-1 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-60" style={{ background: "var(--gradient-gold)" }}>
                    {creating ? t.forum.posting : t.forum.post}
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
