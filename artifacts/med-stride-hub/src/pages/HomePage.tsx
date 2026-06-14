import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useAuth } from "@/lib/auth/AuthContext";
import { useI18n } from "@/lib/i18n/I18nProvider";

/* ── Reusable icon components ───────────────────────────── */
function Icon({ d, className = "w-6 h-6" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  brain: "M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z",
  calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  zap: "M13 2L3 14h9l-1 8 10-12h-9l1-8Z",
  check: "M20 6 9 17l-5-5",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  arrow: "M5 12h14M13 5l7 7-7 7",
  sparkle: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  trending: "M22 7l-8.5 8.5-5-5L2 17",
  graduation: "M22 10v6M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5",
};

/* ── Hero Section ───────────────────────────────────────── */
function HeroSection() {
  const { user } = useAuth();
  const { t } = useI18n();
  const h = t.home.hero;
  return (
    <section className="relative overflow-hidden py-24 md:py-36 lg:py-44">
      {/* Background gradients */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -start-32 w-[600px] h-[600px] rounded-full opacity-[0.06]"
          style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-24 -end-24 w-[500px] h-[500px] rounded-full opacity-[0.05]"
          style={{ background: "radial-gradient(circle, var(--gold-deep) 0%, transparent 70%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold-soft)]/60 bg-[var(--beige)]/70 mb-8 text-xs font-semibold text-[var(--gold-deep)] tracking-wide">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5">
              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {h.badge}
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-ink leading-[1.05] tracking-tight mb-6">
            {h.title1}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {h.title2}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/65 leading-relaxed max-w-2xl mx-auto mb-10">
            {h.subtitle}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href={user ? "/dashboard" : "/signup"}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-semibold text-base premium-shadow hover:scale-[1.02] transition-all"
              style={{ background: "var(--gradient-gold)" }}>
              {user ? h.ctaDashboard : h.ctaStart}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link href="/premium"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-foreground font-semibold text-base border border-border/70 hover:bg-accent hover:border-border transition-all">
              {h.ctaPremium}
            </Link>
          </div>

          {/* Social proof */}
          <p className="mt-8 text-xs text-muted-foreground">
            {h.social}
          </p>
        </div>

        {/* Hero visual */}
        <div className="mt-20 relative max-w-4xl mx-auto">
          <div className="rounded-3xl border border-[var(--gold-soft)]/40 overflow-hidden premium-shadow"
            style={{ background: "linear-gradient(145deg, var(--beige) 0%, color-mix(in oklab, var(--gold) 5%, var(--card)) 100%)" }}>
            <div className="h-2 w-full" style={{ background: "var(--gradient-gold)" }} />
            <div className="p-8 md:p-12">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: ICONS.brain, label: h.cardFlow, sub: h.cardFlowSub },
                  { icon: ICONS.calendar, label: h.cardPlanner, sub: h.cardPlannerSub },
                  { icon: ICONS.users, label: h.cardTwin, sub: h.cardTwinSub },
                  { icon: ICONS.zap, label: h.cardPanic, sub: h.cardPanicSub },
                ].map((c) => (
                  <div key={c.label} className="rounded-2xl border border-white/60 bg-white/60 dark:bg-white/5 p-5 text-center shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-2xl flex items-center justify-center bg-white/70 dark:bg-white/10 text-[var(--gold-deep)]">
                      <Icon d={c.icon} className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-semibold text-ink">{c.label}</p>
                    <p className="text-[0.7rem] text-muted-foreground mt-0.5">{c.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Decorative blur orbs */}
          <div className="absolute -bottom-8 -start-8 w-32 h-32 rounded-full opacity-20 blur-2xl pointer-events-none" style={{ background: "var(--gold)" }} />
          <div className="absolute -top-8 -end-8 w-24 h-24 rounded-full opacity-15 blur-2xl pointer-events-none" style={{ background: "var(--gold-deep)" }} />
        </div>
      </div>
    </section>
  );
}

/* ── Features Section ───────────────────────────────────── */
function FeaturesSection() {
  const { t } = useI18n();
  const f = t.home.features;
  const tools = [
    {
      href: "/study-flow",
      icon: ICONS.brain,
      title: f.flowTitle,
      desc: f.flowDesc,
      badge: f.flowBadge,
      color: "from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20",
      accent: "text-amber-600 dark:text-amber-400",
    },
    {
      href: "/study-planner",
      icon: ICONS.calendar,
      title: f.plannerTitle,
      desc: f.plannerDesc,
      badge: null as string | null,
      color: "from-sky-50 to-blue-50 dark:from-sky-950/20 dark:to-blue-950/20",
      accent: "text-sky-600 dark:text-sky-400",
    },
    {
      href: "/study-twin",
      icon: ICONS.users,
      title: f.twinTitle,
      desc: f.twinDesc,
      badge: null as string | null,
      color: "from-violet-50 to-purple-50 dark:from-violet-950/20 dark:to-purple-950/20",
      accent: "text-violet-600 dark:text-violet-400",
    },
    {
      href: "/exam-panic",
      icon: ICONS.zap,
      title: f.panicTitle,
      desc: f.panicDesc,
      badge: f.panicBadge,
      color: "from-rose-50 to-red-50 dark:from-rose-950/20 dark:to-red-950/20",
      accent: "text-rose-600 dark:text-rose-400",
    },
  ];
  return (
    <section id="tools" className="py-24 lg:py-32 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-3">{f.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-ink mb-4">
            {f.title1}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {f.title2}
            </span>
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto text-base">
            {f.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tools.map((tool) => (
            <Link key={tool.href} href={tool.href} className="group block">
              <div className={`relative rounded-3xl border border-border/50 bg-gradient-to-br ${tool.color} p-8 h-full card-shadow group-hover:premium-shadow group-hover:-translate-y-1 transition-all duration-300`}>
                {tool.badge && (
                  <span className="absolute top-5 end-5 text-[0.65rem] font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
                    style={{ background: "var(--gradient-gold)" }}>
                    {tool.badge}
                  </span>
                )}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${tool.accent} bg-white/70 dark:bg-white/10`}>
                  <Icon d={tool.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-ink mb-3">{tool.title}</h3>
                <p className="text-foreground/65 leading-relaxed text-sm">{tool.desc}</p>
                <div className={`mt-5 flex items-center gap-1.5 text-xs font-semibold ${tool.accent}`}>
                  {f.explore}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Why Easy A+ Section ────────────────────────────────── */
function WhySection() {
  const { t } = useI18n();
  const w = t.home.why;
  const items = [
    { icon: ICONS.graduation, title: w.item1Title, desc: w.item1Desc },
    { icon: ICONS.sparkle, title: w.item2Title, desc: w.item2Desc },
    { icon: ICONS.trending, title: w.item3Title, desc: w.item3Desc },
    { icon: ICONS.shield, title: w.item4Title, desc: w.item4Desc },
  ];
  return (
    <section className="py-24 lg:py-32 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-3">{w.eyebrow}</p>
            <h2 className="text-4xl md:text-5xl font-bold text-ink mb-6 leading-tight">
              {w.title1}{" "}
              <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {w.title2}
              </span>
            </h2>
            <p className="text-foreground/60 leading-relaxed mb-8">
              {w.body}
            </p>
            <Link href="/signup"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
              style={{ background: "var(--gradient-gold)" }}>
              {w.cta}
              <Icon d={ICONS.arrow} className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {items.map((item) => (
              <div key={item.title} className="rounded-2xl border border-border/60 bg-card p-6 card-shadow">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "color-mix(in oklab,var(--gold) 12%,var(--beige))", color: "var(--gold-deep)" }}>
                  <Icon d={item.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-ink mb-2 text-sm">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Future Vision Section ──────────────────────────────── */
function FutureVisionSection() {
  const { t } = useI18n();
  const r = t.home.roadmap;
  const phases = [
    { phase: r.nowLive, label: r.labelLive, items: [r.live1, r.live2, r.live3, r.live4, r.live5], done: true },
    { phase: r.phase2, label: r.labelDev, items: [r.dev1, r.dev2, r.dev3, r.dev4, r.dev5], done: false },
    { phase: r.phase3, label: r.labelSoon, items: [r.soon1, r.soon2, r.soon3, r.soon4, r.soon5], done: false },
  ];
  return (
    <section className="py-24 lg:py-32 border-t border-border/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-3">{r.eyebrow}</p>
          <h2 className="text-4xl md:text-5xl font-bold text-ink mb-4">
            {r.title1}{" "}
            <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              {r.title2}
            </span>
          </h2>
          <p className="text-foreground/60 max-w-xl mx-auto">
            {r.body}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {phases.map((phase, idx) => (
            <div key={idx} className={`rounded-3xl border p-8 relative overflow-hidden ${phase.done
              ? "border-[var(--gold-soft)]/60 bg-gradient-to-br from-[var(--beige)] to-[color-mix(in_oklab,var(--gold)_5%,var(--card))]"
              : "border-border/50 bg-card"}`}>
              {phase.done && (
                <div className="absolute top-0 start-0 end-0 h-1" style={{ background: "var(--gradient-gold)" }} />
              )}
              <div className="mb-5">
                <span className={`text-[0.65rem] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${phase.done
                  ? "text-white" : "text-muted-foreground border border-border/60 bg-transparent"}`}
                  style={phase.done ? { background: "var(--gradient-gold)" } : {}}>
                  {phase.done ? "✓ " : ""}{phase.phase}
                </span>
              </div>
              <h3 className="text-lg font-bold text-ink mb-1">{phase.label}</h3>
              <ul className="mt-4 space-y-2.5">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${phase.done ? "text-[var(--gold-deep)]" : "text-muted-foreground/40 border border-border"}`}
                      style={phase.done ? { background: "color-mix(in oklab,var(--gold) 15%,var(--beige))" } : {}}>
                      {phase.done
                        ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-2.5 h-2.5"><path d="M20 6L9 17l-5-5" strokeLinecap="round" /></svg>
                        : <span className="w-1.5 h-1.5 rounded-full bg-border/60 block mx-auto" />
                      }
                    </span>
                    <span className={phase.done ? "text-foreground/80" : "text-muted-foreground"}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── CTA Section ────────────────────────────────────────── */
function CTASection() {
  const { user } = useAuth();
  const { t } = useI18n();
  const c = t.home.cta;
  return (
    <section className="py-24 lg:py-32 border-t border-border/60">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <div className="rounded-3xl border border-[var(--gold-soft)]/50 overflow-hidden premium-shadow"
          style={{ background: "linear-gradient(145deg, var(--beige), color-mix(in oklab, var(--gold) 8%, var(--card)))" }}>
          <div className="h-1.5 w-full" style={{ background: "var(--gradient-gold)" }} />
          <div className="p-12 md:p-16">
            <div className="text-4xl mb-4 font-display italic text-[var(--gold-deep)] font-bold">A<sup className="text-2xl">+</sup></div>
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-4">
              {c.title1}{" "}
              <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {c.title2}
              </span>
            </h2>
            <p className="text-foreground/60 mb-8 text-base leading-relaxed">
              {c.body}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href={user ? "/dashboard" : "/signup"}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-white font-semibold premium-shadow hover:scale-[1.02] transition-all"
                style={{ background: "var(--gradient-gold)" }}>
                {user ? c.primaryDashboard : c.primaryGuest}
                <Icon d={ICONS.arrow} className="w-4 h-4" />
              </Link>
              <Link href="/premium"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl text-[var(--gold-deep)] font-semibold border border-[var(--gold-soft)]/60 bg-card/50 hover:bg-card/80 transition-all">
                {c.secondary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Stats bar ──────────────────────────────────────────── */
function StatsBar() {
  const { t } = useI18n();
  const s = t.home.stats;
  return (
    <section className="border-y border-border/60 py-10 bg-card/50">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "4", label: s.tools },
            { value: "2", label: s.fields },
            { value: "100%", label: s.free },
            { value: "24/7", label: s.availability },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold mb-1" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Main export ────────────────────────────────────────── */
export function HomePage() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <GoldBackdrop />
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsBar />
        <FeaturesSection />
        <WhySection />
        <FutureVisionSection />
        <CTASection />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
