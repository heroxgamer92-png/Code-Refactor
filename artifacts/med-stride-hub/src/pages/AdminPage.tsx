import { useState, useEffect, useCallback } from "react";
import { useI18n } from "@/lib/i18n/I18nProvider";

const TOKEN_KEY = "zm_admin_token";

interface Stats {
  totalViews: number; todayViews: number; weeklyViews: number; monthlyViews: number;
  uniqueSessions: number; totalUsers: number; premiumUsers: number;
  deviceTypes: Array<{ type: string; count: number }>;
  topPages: Array<{ page: string; count: number }>;
  dailyViews: Array<{ date: string; count: number }>;
}

interface AdminUser {
  id: number; name: string; email: string; role: string;
  premium_plan: string | null; xp: number; level: number; streak: number;
  created_at: string; last_login: string | null;
}

interface Coupon {
  id: number; code: string; discount_percent: number; plan: string;
  used_by_email: string | null; used_at: string | null; created_at: string;
}

/* ── SVG bar chart ─────────────────────────────────────── */
function BarChart({ data }: { data: Array<{ date: string; count: number }> }) {
  const { t } = useI18n();
  const last7 = data.slice(-7);
  if (!last7.length) return <p className="text-center text-sm text-muted-foreground py-8">{t.admin.noDataYet}</p>;
  const max = Math.max(...last7.map((d) => d.count), 1);
  const W = 560; const H = 130; const PAD = 8;
  const slotW = (W - PAD * 2) / last7.length;
  const barW = Math.min(slotW * 0.6, 36);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
      <defs>
        <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.84 0.1 85)" />
          <stop offset="100%" stopColor="oklch(0.7 0.13 70)" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((frac) => (
        <line key={frac} x1={PAD} y1={H - 22 - frac * (H - 38)} x2={W - PAD} y2={H - 22 - frac * (H - 38)}
          stroke="currentColor" strokeOpacity="0.07" strokeWidth="1" />
      ))}
      {last7.map((d, i) => {
        const barH = Math.max((d.count / max) * (H - 38), 2);
        const x = PAD + i * slotW + (slotW - barW) / 2;
        const y = H - 22 - barH;
        return (
          <g key={d.date}>
            <rect x={x} y={y} width={barW} height={barH} rx="4" fill="url(#ag)" />
            {d.count > 0 && <text x={x + barW / 2} y={y - 5} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.7">{d.count}</text>}
            <text x={x + barW / 2} y={H - 6} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.55">{d.date.slice(5)}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ── Stat card ─────────────────────────────────────────── */
function StatCard({ label, value, sub, gold = false }: { label: string; value: number | string; sub?: string; gold?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${gold ? "border-[var(--gold-soft)]/60" : "border-border/60 bg-card"}`}
      style={gold ? { background: "linear-gradient(145deg,var(--beige),color-mix(in oklab,var(--gold) 8%,var(--card)))" } : {}}>
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">{label}</p>
      <p className="text-3xl font-bold mt-2 mb-1" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>
      {sub && <p className="text-[0.72rem] text-muted-foreground">{sub}</p>}
    </div>
  );
}

/* ── Login Screen ──────────────────────────────────────── */
function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const { t } = useI18n();
  const [pw, setPw] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError("");
    try {
      const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
      if (r.ok) { const { token } = await r.json() as { token: string }; localStorage.setItem(TOKEN_KEY, token); onLogin(token); }
      else setError(t.admin.incorrectPassword);
    } catch { setError(t.admin.connectionError); } finally { setLoading(false); }
  }
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ background: "var(--gradient-gold)" }}>A<sup style={{ fontSize: "0.55em" }}>+</sup></span>
          <div><div className="font-bold text-ink text-lg">Easy A<sup>+</sup></div><div className="text-[0.6rem] tracking-[0.25em] text-muted-foreground uppercase">{t.admin.adminPanel}</div></div>
        </div>
        <form onSubmit={submit} className="rounded-3xl border border-border/60 bg-card p-8 shadow-xl space-y-5">
          <h1 className="text-xl font-bold text-ink text-center">{t.admin.secureAccess}</h1>
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">{t.admin.adminPassword}</label>
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus required
              className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors" />
          </div>
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <button type="submit" disabled={loading || !pw}
            className="w-full h-11 rounded-xl text-white font-semibold disabled:opacity-50 transition-all hover:scale-[1.01]"
            style={{ background: "var(--gradient-gold)" }}>
            {loading ? t.admin.verifying : t.admin.accessDashboard}
          </button>
        </form>
        <p className="text-center text-xs text-muted-foreground/50 mt-6">{t.admin.notLinked}</p>
      </div>
    </div>
  );
}

/* ── Analytics Tab ─────────────────────────────────────── */
function AnalyticsTab({ token, onLogout }: { token: string; onLogout: () => void }) {
  const { t } = useI18n();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetch_ = useCallback(async () => {
    setLoading(true);
    try {
      const r = await fetch("/api/admin/stats", { headers: { Authorization: `Bearer ${token}` } });
      if (r.status === 401) { onLogout(); return; }
      if (!r.ok) { setError(t.admin.failedStats); return; }
      setStats(await r.json() as Stats);
    } catch { setError(t.admin.networkError); } finally { setLoading(false); }
  }, [token, onLogout, t]);

  useEffect(() => { void fetch_(); }, [fetch_]);

  if (loading && !stats) return <div className="flex justify-center py-24"><svg className="w-8 h-8 animate-spin text-[var(--gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" /></svg></div>;
  if (error) return <div className="rounded-2xl bg-red-50 border border-red-200 p-6 text-red-600 text-sm">{error}</div>;
  if (!stats) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label={t.admin.totalUsers} value={stats.totalUsers} sub={t.admin.allTime} gold />
        <StatCard label={t.admin.premiumUsers} value={stats.premiumUsers} sub={t.admin.activeSubscriptions} gold />
        <StatCard label={t.admin.todaysViews} value={stats.todayViews} sub={new Date().toLocaleDateString()} />
        <StatCard label={t.admin.monthlyViews} value={stats.monthlyViews} sub={t.admin.last30Days} />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label={t.admin.totalPageViews} value={stats.totalViews} sub={t.admin.allTime} />
        <StatCard label={t.admin.thisWeek} value={stats.weeklyViews} sub={t.admin.last7Days} />
        <StatCard label={t.admin.uniqueSessions} value={stats.uniqueSessions} sub={t.admin.allTime} />
        <StatCard label={t.admin.freeUsers} value={stats.totalUsers - stats.premiumUsers} sub={t.admin.nonPremium} />
      </div>
      <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-ink">{t.admin.dailyViewsTitle}</h2>
          <button onClick={fetch_} className="text-xs text-muted-foreground hover:text-foreground border border-border/60 rounded-lg px-3 py-1 transition-colors">{t.admin.refresh}</button>
        </div>
        <BarChart data={stats.dailyViews} />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-ink mb-4">{t.admin.topPages}</h2>
          {stats.topPages.length === 0 ? <p className="text-sm text-muted-foreground">{t.admin.noDataYet}</p> : (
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
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "var(--gradient-gold)" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-ink mb-4">{t.admin.monthlyTrend}</h2>
          <BarChart data={stats.dailyViews} />
        </div>
      </div>
    </div>
  );
}

/* ── Users Tab ─────────────────────────────────────────── */
function UsersTab({ token, onLogout }: { token: string; onLogout: () => void }) {
  const { t } = useI18n();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/admin/users", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => { if (r.status === 401) { onLogout(); return null; } return r.json() as Promise<{ users: AdminUser[] }>; })
      .then((d) => { if (d) setUsers(d.users); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [token, onLogout]);

  const filtered = users.filter((u) =>
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.name.toLowerCase().includes(search.toLowerCase()),
  );

  function premiumBadge(plan: string | null) {
    if (!plan) return <span className="text-[0.65rem] text-muted-foreground border border-border/60 rounded-full px-2 py-0.5">{t.admin.free}</span>;
    const colors: Record<string, string> = { lifetime: "#8b6914", monthly: "#c9a84c", yearly: "#d4af70" };
    return <span className="text-[0.65rem] text-white rounded-full px-2.5 py-0.5 font-semibold capitalize"
      style={{ background: colors[plan] ?? "var(--gradient-gold)" }}>{t.admin.plans[plan] ?? plan}</span>;
  }

  if (loading) return <div className="flex justify-center py-24"><svg className="w-8 h-8 animate-spin text-[var(--gold)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" /></svg></div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-lg font-bold text-ink">{t.admin.userDatabase}</h2>
          <p className="text-xs text-muted-foreground">{t.admin.registeredUsers(users.length)}</p>
        </div>
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t.admin.searchPlaceholder}
          className="h-9 w-full sm:w-64 rounded-xl border border-border/70 bg-background px-3 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors" />
      </div>
      <div className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/60" style={{ background: "color-mix(in oklab,var(--gold) 4%,var(--background))" }}>
                {[t.admin.thName, t.admin.thRole, t.admin.thPremium, t.admin.thXpLevel, t.admin.thStreak, t.admin.thJoined, t.admin.thLastLogin].map((h) => (
                  <th key={h} className="px-4 py-3 text-start text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-10 text-center text-sm text-muted-foreground">{t.admin.noUsersFound}</td></tr>
              ) : filtered.map((u) => (
                <tr key={u.id} className="hover:bg-accent/40 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium text-ink text-xs">{u.name}</p>
                    <p className="text-[0.68rem] text-muted-foreground">{u.email}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[0.65rem] font-semibold capitalize px-2 py-0.5 rounded-full ${u.role === "owner" ? "text-white" : "border border-border/60 text-muted-foreground"}`}
                      style={u.role === "owner" ? { background: "var(--gradient-gold)" } : {}}>
                      {t.admin.roles[u.role] ?? u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">{premiumBadge(u.premium_plan)}</td>
                  <td className="px-4 py-3 text-xs text-foreground/80">{t.admin.xpLevel(u.xp.toLocaleString(), u.level)}</td>
                  <td className="px-4 py-3 text-xs text-foreground/80">{t.admin.daysUnit(u.streak)}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">{u.last_login ? new Date(u.last_login).toLocaleDateString() : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── Coupons Tab ───────────────────────────────────────── */
function CouponsTab({ token, onLogout }: { token: string; onLogout: () => void }) {
  const { t } = useI18n();
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [pct, setPct] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchCoupons = useCallback(async () => {
    const r = await fetch("/api/admin/coupons", { headers: { Authorization: `Bearer ${token}` } });
    if (r.status === 401) { onLogout(); return; }
    const d = await r.json() as { coupons: Coupon[] };
    setCoupons(d.coupons);
    setLoading(false);
  }, [token, onLogout]);

  useEffect(() => { void fetchCoupons(); }, [fetchCoupons]);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    setGenerating(true); setGenerated(null);
    try {
      const r = await fetch("/api/admin/coupons/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ discount_percent: Number(pct) }),
      });
      const d = await r.json() as { code: string };
      setGenerated(d.code);
      await fetchCoupons();
    } catch {} finally { setGenerating(false); }
  }

  return (
    <div className="space-y-8">
      {/* Generator */}
      <div className="rounded-3xl border border-[var(--gold-soft)]/60 p-8"
        style={{ background: "linear-gradient(145deg,var(--beige),color-mix(in oklab,var(--gold) 6%,var(--card)))" }}>
        <h2 className="text-lg font-bold text-ink mb-1">{t.admin.generatorTitle}</h2>
        <p className="text-xs text-muted-foreground mb-6">{t.admin.generatorSubtitle}</p>
        <form onSubmit={generate} className="flex items-end gap-3 flex-wrap">
          <div>
            <label className="block text-xs font-semibold text-foreground/70 mb-2 uppercase tracking-wider">{t.admin.discountPercent}</label>
            <div className="relative">
              <input type="number" min="1" max="100" value={pct} onChange={(e) => setPct(e.target.value)} placeholder="50"
                className="h-12 w-32 rounded-2xl border border-border/70 bg-background px-4 text-xl font-bold text-ink focus:outline-none focus:border-[var(--gold-soft)] transition-colors text-center" />
              <span className="absolute end-3 top-1/2 -translate-y-1/2 text-xl font-bold text-[var(--gold-deep)]">%</span>
            </div>
          </div>
          <button type="submit" disabled={!pct || generating}
            className="h-12 px-8 rounded-2xl text-white font-bold disabled:opacity-50 transition-all hover:scale-[1.02] text-sm"
            style={{ background: "var(--gradient-gold)" }}>
            {generating ? t.admin.generating : t.admin.generateCode}
          </button>
        </form>

        {generated && (
          <div className="mt-6 rounded-2xl border border-[var(--gold-soft)] bg-card/70 p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-[0.65rem] uppercase tracking-widest text-[var(--gold-deep)] font-bold mb-1">{t.admin.generatedCode}</p>
              <p className="text-2xl font-mono font-bold text-ink tracking-wider">{generated}</p>
            </div>
            <button onClick={() => { void navigator.clipboard.writeText(generated); }}
              className="px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--gold-soft)]/60 text-[var(--gold-deep)] hover:bg-[var(--beige)] transition-colors">
              {t.admin.copy}
            </button>
          </div>
        )}
      </div>

      {/* Codes list */}
      <div>
        <h2 className="text-lg font-bold text-ink mb-4">{t.admin.allCodes(coupons.length)}</h2>
        {loading ? <p className="text-sm text-muted-foreground">{t.admin.loading}</p> : (
          <div className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60" style={{ background: "color-mix(in oklab,var(--gold) 4%,var(--background))" }}>
                    {[t.admin.thCode, t.admin.thDiscount, t.admin.thPlan, t.admin.thStatus, t.admin.thUsedBy, t.admin.thCreated].map((h) => (
                      <th key={h} className="px-4 py-3 text-start text-[0.7rem] font-semibold uppercase tracking-wider text-muted-foreground">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {coupons.length === 0 ? (
                    <tr><td colSpan={6} className="px-4 py-10 text-center text-sm text-muted-foreground">{t.admin.noCodesYet}</td></tr>
                  ) : coupons.map((c) => (
                    <tr key={c.id} className="hover:bg-accent/40 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-ink text-xs">{c.code}</td>
                      <td className="px-4 py-3">
                        <span className="text-[0.7rem] font-bold text-white px-2.5 py-1 rounded-full" style={{ background: "var(--gradient-gold)" }}>
                          {t.admin.percentOff(c.discount_percent)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground capitalize">{t.admin.plans[c.plan] ?? c.plan}</td>
                      <td className="px-4 py-3">
                        {c.used_at
                          ? <span className="text-[0.65rem] text-red-500 border border-red-200 rounded-full px-2 py-0.5">{t.admin.used}</span>
                          : <span className="text-[0.65rem] text-green-600 border border-green-200 rounded-full px-2 py-0.5">{t.admin.active}</span>}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{c.used_by_email ?? "—"}</td>
                      <td className="px-4 py-3 text-xs text-muted-foreground">{new Date(c.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main Dashboard ────────────────────────────────────── */
function Dashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const { t } = useI18n();
  const [tab, setTab] = useState<"analytics" | "users" | "coupons">("analytics");

  async function logout() {
    await fetch("/api/admin/logout", { method: "DELETE", headers: { Authorization: `Bearer ${token}` } }).catch(() => {});
    onLogout();
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 glass border-b border-border/60">
        <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ background: "var(--gradient-gold)" }}>
              A<sup style={{ fontSize: "0.55em" }}>+</sup>
            </span>
            <div>
              <span className="font-bold text-ink text-sm">Easy A⁺</span>
              <span className="ms-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">{t.admin.admin}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center rounded-xl border border-border/60 overflow-hidden">
              {([["analytics", t.admin.tabAnalytics], ["users", t.admin.tabUsers], ["coupons", t.admin.tabCoupons]] as const).map(([id, label]) => (
                <button key={id} onClick={() => setTab(id)}
                  className={`px-4 py-1.5 text-xs font-semibold transition-colors ${tab === id ? "text-white" : "text-muted-foreground hover:text-foreground"}`}
                  style={tab === id ? { background: "var(--gradient-gold)" } : {}}>
                  {label}
                </button>
              ))}
            </div>
            <button onClick={logout}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground border border-border/60 rounded-full px-3 py-1.5 transition-colors">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3 h-3">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t.admin.logout}
            </button>
          </div>
        </div>
        {/* Mobile tab bar */}
        <div className="sm:hidden flex border-t border-border/60">
          {([["analytics", t.admin.tabAnalytics], ["users", t.admin.tabUsers], ["coupons", t.admin.tabCoupons]] as const).map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)}
              className={`flex-1 py-2 text-xs font-semibold transition-colors ${tab === id ? "text-white" : "text-muted-foreground"}`}
              style={tab === id ? { background: "var(--gradient-gold)" } : {}}>
              {label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-ink">{t.admin.dashboardTitles[tab]}</h1>
          <p className="text-sm text-muted-foreground mt-1">{t.admin.panelTime} {new Date().toLocaleTimeString()}</p>
        </div>
        {tab === "analytics" && <AnalyticsTab token={token} onLogout={onLogout} />}
        {tab === "users" && <UsersTab token={token} onLogout={onLogout} />}
        {tab === "coupons" && <CouponsTab token={token} onLogout={onLogout} />}
      </main>
    </div>
  );
}

/* Decode a base64url-encoded JWT segment safely (handles -, _, and missing padding) */
function decodeJwtSegment(segment: string): string {
  let base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padding = base64.length % 4;
  if (padding) base64 += "=".repeat(4 - padding);
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/* Decode main user JWT to check owner role (no secret needed — just inspecting payload) */
function getOwnerMainToken(): string | null {
  try {
    const mainToken = localStorage.getItem("zm_auth_token");
    if (!mainToken) return null;
    const parts = mainToken.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(decodeJwtSegment(parts[1]!)) as { role?: string; exp?: number };
    if (payload.role === "owner" && payload.exp && payload.exp * 1000 > Date.now()) {
      return mainToken; // Valid owner JWT — auto-login
    }
    return null;
  } catch { return null; }
}

export function AdminPage() {
  const [token, setToken] = useState<string | null>(() => {
    // Owner auto-login: check main JWT first
    const ownerToken = getOwnerMainToken();
    if (ownerToken) return ownerToken;
    // Fall back to stored admin session token
    try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
  });
  const [isOwnerMode] = useState(() => Boolean(getOwnerMainToken()));

  function handleLogin(t: string) { setToken(t); }
  function handleLogout() {
    // Only clear admin session token when in normal mode; never touch main JWT
    if (!isOwnerMode) { try { localStorage.removeItem(TOKEN_KEY); } catch {} }
    setToken(null);
  }
  if (!token) return <LoginScreen onLogin={handleLogin} />;
  return <Dashboard token={token} onLogout={handleLogout} />;
}
