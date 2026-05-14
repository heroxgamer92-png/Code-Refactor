import { useState, useEffect, useCallback } from "react";
import { HeartIcon } from "@/components/MedicalDecor";

const TOKEN_KEY = "zm_admin_token";

interface Stats {
  totalViews: number;
  todayViews: number;
  weeklyViews: number;
  monthlyViews: number;
  uniqueSessions: number;
  deviceTypes: Array<{ type: string; count: number }>;
  topPages: Array<{ page: string; count: number }>;
  dailyViews: Array<{ date: string; count: number }>;
  recentContacts: Array<{ name: string; email: string; subject: string; created_at: string }>;
}

/* ── Mini SVG bar chart ───────────────────────────────────── */
function BarChart({ data }: { data: Array<{ date: string; count: number }> }) {
  const last7 = data.slice(-7);
  if (!last7.length) return <p className="text-center text-sm text-muted-foreground py-8">No data yet</p>;
  const max = Math.max(...last7.map((d) => d.count), 1);
  const W = 560; const H = 130; const PAD = 8;
  const slotW = (W - PAD * 2) / last7.length;
  const barW = Math.min(slotW * 0.6, 36);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" aria-label="Daily views last 7 days">
      <defs>
        <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.84 0.1 85)" />
          <stop offset="100%" stopColor="oklch(0.7 0.13 70)" />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
        <line key={frac} x1={PAD} y1={H - 22 - frac * (H - 38)} x2={W - PAD} y2={H - 22 - frac * (H - 38)}
          stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
      ))}
      {last7.map((d, i) => {
        const barH = Math.max((d.count / max) * (H - 38), 2);
        const x = PAD + i * slotW + (slotW - barW) / 2;
        const y = H - 22 - barH;
        const label = d.date.slice(5); // MM-DD
        return (
          <g key={d.date}>
            <rect x={x} y={y} width={barW} height={barH} rx="4" fill="url(#ag)" className="hover:opacity-80 transition-opacity" />
            {d.count > 0 && (
              <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.7">{d.count}</text>
            )}
            <text x={x + barW / 2} y={H - 6} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.55">{label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Donut chart ─────────────────────────────────────────── */
function DeviceDonut({ deviceTypes }: { deviceTypes: Stats["deviceTypes"] }) {
  const total = deviceTypes.reduce((s, d) => s + d.count, 0) || 1;
  const colors = { mobile: "#c9a84c", desktop: "#8b6914", tablet: "#d4af70", other: "#e8d5a0" };
  const R = 38; const cx = 50; const cy = 50;
  const C = 2 * Math.PI * R;
  let offset = 0;
  const segments = deviceTypes.map((d) => {
    const pct = d.count / total;
    const dash = pct * C;
    const seg = { ...d, pct, offset, dash };
    offset += dash;
    return seg;
  });

  return (
    <div className="flex items-center gap-6">
      <svg viewBox="0 0 100 100" className="w-24 h-24 flex-shrink-0" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--border)" strokeWidth="12" />
        {segments.map((s) => (
          <circle key={s.type} cx={cx} cy={cy} r={R} fill="none"
            stroke={(colors as Record<string, string>)[s.type] ?? "#e8d5a0"}
            strokeWidth="12"
            strokeDasharray={`${s.dash} ${C - s.dash}`}
            strokeDashoffset={-s.offset}
            strokeLinecap="butt"
          />
        ))}
        <text x={cx} y={cy + 2} textAnchor="middle" dominantBaseline="middle" fontSize="16" fontWeight="bold"
          fill="currentColor" style={{ transform: "rotate(90deg)", transformOrigin: "50% 50%" }}>
          {total}
        </text>
      </svg>
      <div className="flex flex-col gap-2">
        {segments.map((s) => (
          <div key={s.type} className="flex items-center gap-2 text-xs">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ background: (colors as Record<string, string>)[s.type] ?? "#e8d5a0" }} />
            <span className="capitalize text-foreground/80">{s.type}</span>
            <span className="text-muted-foreground ms-auto">
              {Math.round(s.pct * 100)}% ({s.count})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Stat card ───────────────────────────────────────────── */
function StatCard({ label, value, sub }: { label: string; value: number | string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">{label}</p>
      <p className="text-3xl font-bold mt-2 mb-1" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>
      {sub && <p className="text-[0.72rem] text-muted-foreground">{sub}</p>}
    </div>
  );
}

/* ── Login screen ───────────────────────────────────────── */
function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw }),
      });
      if (r.ok) {
        const { token } = await r.json();
        localStorage.setItem(TOKEN_KEY, token);
        onLogin(token);
      } else {
        setError("Incorrect password. Try again.");
      }
    } catch {
      setError("Connection error. Is the server running?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: "var(--gradient-gold)" }}>
            <HeartIcon className="w-5 h-5" />
          </span>
          <div>
            <div className="font-bold text-ink text-lg">zIAd's <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>MED</span></div>
            <div className="text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">Admin Panel</div>
          </div>
        </div>
        <form onSubmit={submit} className="rounded-3xl border border-border/60 bg-card p-8 shadow-xl space-y-5">
          <h1 className="text-xl font-bold text-ink text-center">Secure Access</h1>
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">Admin Password</label>
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus required
              className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors" />
          </div>
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <button type="submit" disabled={loading || !pw}
            className="w-full h-11 rounded-xl text-white font-semibold disabled:opacity-50 transition-all hover:scale-[1.01]"
            style={{ background: "var(--gradient-gold)" }}>
            {loading ? "Verifying…" : "Access Dashboard →"}
          </button>
        </form>
        <p className="text-center text-xs text-muted-foreground/50 mt-6">This page is not linked publicly.</p>
      </div>
    </div>
  );
}

/* ── Main dashboard ─────────────────────────────────────── */
function Dashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/admin/stats", { headers: { Authorization: `Bearer ${token}` } });
      if (r.status === 401) { onLogout(); return; }
      if (!r.ok) { setError("Failed to load stats."); return; }
      setStats(await r.json());
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }, [token, onLogout]);

  useEffect(() => { fetchStats(); }, [fetchStats]);

  async function logout() {
    await fetch("/api/admin/logout", { method: "DELETE", headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
    onLogout();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 glass border-b border-border/60">
        <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ background: "var(--gradient-gold)" }}>
              <HeartIcon className="w-4 h-4" />
            </span>
            <div>
              <span className="font-bold text-ink text-sm">zIAd's MED</span>
              <span className="ms-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">Admin</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchStats} title="Refresh"
              className="w-8 h-8 rounded-full border border-border/70 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5">
                <path d="M1 4v6h6M23 20v-6h-6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20.5 9A9 9 0 0 0 5.6 5.6L1 10M23 14l-4.6 4.4A9 9 0 0 1 3.5 15" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button onClick={logout}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border/60 rounded-full px-3 py-1.5 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-8">
        {loading && !stats && (
          <div className="flex items-center justify-center py-24">
            <svg className="w-8 h-8 animate-spin text-[var(--gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" strokeOpacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
            </svg>
          </div>
        )}
        {error && <div className="rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 p-6 text-red-600 dark:text-red-400 text-sm mb-6">{error}</div>}

        {stats && (
          <div className="space-y-8">
            {/* Page title */}
            <div>
              <h1 className="text-2xl font-bold text-ink">Analytics Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time data from your medical platform · Last updated {new Date().toLocaleTimeString()}
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Page Views" value={stats.totalViews} sub="All time" />
              <StatCard label="Today's Views" value={stats.todayViews} sub={new Date().toLocaleDateString()} />
              <StatCard label="This Week" value={stats.weeklyViews} sub="Last 7 days" />
              <StatCard label="Unique Sessions" value={stats.uniqueSessions} sub="All time visitors" />
            </div>

            {/* Charts row */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Bar chart */}
              <div className="lg:col-span-2 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold text-ink mb-4">Daily Views — Last 7 Days</h2>
                <BarChart data={stats.dailyViews} />
              </div>

              {/* Device breakdown */}
              <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold text-ink mb-4">Device Breakdown</h2>
                {stats.deviceTypes.length === 0
                  ? <p className="text-sm text-muted-foreground">No data yet</p>
                  : <DeviceDonut deviceTypes={stats.deviceTypes} />
                }
              </div>
            </div>

            {/* Top pages + Recent contacts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Top pages */}
              <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold text-ink mb-4">Top Pages</h2>
                {stats.topPages.length === 0
                  ? <p className="text-sm text-muted-foreground">No page views recorded yet</p>
                  : (
                    <div className="space-y-3">
                      {stats.topPages.slice(0, 8).map((p) => {
                        const maxCount = stats.topPages[0]?.count ?? 1;
                        const pct = (p.count / maxCount) * 100;
                        return (
                          <div key={p.page}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-foreground/80 font-medium truncate max-w-[200px]">{p.page || "/"}</span>
                              <span className="text-muted-foreground ms-2 flex-shrink-0">{p.count.toLocaleString()}</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-border/60 overflow-hidden">
                              <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, background: "var(--gradient-gold)" }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )
                }
              </div>

              {/* Recent contacts */}
              <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
                <h2 className="text-sm font-semibold text-ink mb-4">Recent Contact Submissions</h2>
                {stats.recentContacts.length === 0
                  ? <p className="text-sm text-muted-foreground">No messages yet</p>
                  : (
                    <div className="space-y-3">
                      {stats.recentContacts.map((c, i) => (
                        <div key={i} className="flex items-start gap-3 py-3 border-b border-border/50 last:border-0">
                          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--gold-deep)] flex-shrink-0 text-xs font-bold"
                            style={{ background: "color-mix(in oklab,var(--gold) 12%,var(--beige))" }}>
                            {c.name.charAt(0).toUpperCase()}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink">{c.name}</p>
                            <p className="text-[0.7rem] text-muted-foreground truncate">{c.subject}</p>
                            <a href={`mailto:${c.email}`} className="text-[0.68rem] text-[var(--gold-deep)] hover:underline">{c.email}</a>
                          </div>
                          <span className="text-[0.62rem] text-muted-foreground flex-shrink-0 ms-auto">
                            {new Date(c.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  )
                }
              </div>
            </div>

            {/* Monthly bar chart */}
            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
              <h2 className="text-sm font-semibold text-ink mb-4">Monthly Trend — Last 30 Days</h2>
              <BarChart data={stats.dailyViews} />
            </div>

            {/* Info footer */}
            <div className="rounded-2xl border border-[var(--gold-soft)]/40 bg-[var(--beige)]/50 p-5 text-sm text-foreground/70">
              <p className="font-medium text-ink text-xs uppercase tracking-widest mb-2">Security Note</p>
              <p className="text-xs leading-relaxed">
                This dashboard is only accessible at <code className="text-[var(--gold-deep)]">/zm-admin</code>.
                It is not linked from any public page or navigation. Change your admin password by setting the{" "}
                <code className="text-[var(--gold-deep)]">ADMIN_PASSWORD</code> environment variable.
                Contact emails are sent to <code className="text-[var(--gold-deep)]">heroxgamer92@gmail.com</code> when{" "}
                <code className="text-[var(--gold-deep)]">GMAIL_APP_PASSWORD</code> is configured.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* ── AdminPage entry point ──────────────────────────────── */
export function AdminPage() {
  const [token, setToken] = useState<string | null>(() => {
    try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
  });

  function handleLogin(t: string) { setToken(t); }
  function handleLogout() {
    try { localStorage.removeItem(TOKEN_KEY); } catch {}
    setToken(null);
  }

  if (!token) return <LoginScreen onLogin={handleLogin} />;
  return <Dashboard token={token} onLogout={handleLogout} />;
}
