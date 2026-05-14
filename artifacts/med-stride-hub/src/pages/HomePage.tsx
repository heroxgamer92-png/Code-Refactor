import { Link } from "wouter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { ReadingProgress } from "@/components/ReadingProgress";
import { AdSlot } from "@/components/AdSlot";
import { RelatedArticles } from "@/components/RelatedArticles";
import { Newsletter } from "@/components/Newsletter";
import { BackToTop } from "@/components/BackToTop";
import { ECGLine, HeartIcon, CrossIcon } from "@/components/MedicalDecor";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { NavigationCards } from "@/components/NavigationCards";
import { AboutSection } from "@/components/AboutSection";
import { CreatorSection } from "@/components/CreatorSection";
import { useI18n } from "@/lib/i18n/I18nProvider";

/** Featured article card shown on homepage */
function FeaturedGuide() {
  const { locale } = useI18n();
  const isAr = locale === "ar";

  return (
    <section className="relative py-20 lg:py-28 border-t border-border/60 overflow-hidden">
      <CrossIcon className="absolute top-12 start-8 w-10 h-10 text-[var(--gold-soft)] opacity-15 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-3">
              {isAr ? "المقالات المميزة" : "Featured Guides"}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-ink">
              {isAr ? "أحدث الأدلة الطبية" : "Latest Medical Guides"}
            </h2>
          </div>
          <Link
            href="/notebooklm-guide"
            className="flex items-center gap-1.5 text-sm font-medium text-[var(--gold-deep)] hover:text-foreground transition-colors shrink-0"
          >
            {isAr ? "جميع المقالات" : "All articles"}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4 rtl:-scale-x-100">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {/* Featured article card */}
        <Link href="/notebooklm-guide" className="block group">
          <div className="relative rounded-[2rem] border border-[var(--gold-soft)]/50 bg-card overflow-hidden card-shadow group-hover:premium-shadow group-hover:-translate-y-1 transition-all duration-400">
            {/* Gold accent bar */}
            <div className="h-1.5 w-full" style={{ background: "var(--gradient-gold)" }} />

            <div className="p-8 md:p-12">
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
                {/* Left: content */}
                <div className="flex-1">
                  {/* Category + featured badge */}
                  <div className="flex items-center gap-3 mb-5">
                    <span
                      className="text-[0.62rem] uppercase tracking-[0.22em] font-bold px-3 py-1 rounded-full text-white"
                      style={{ background: "var(--gradient-gold)" }}
                    >
                      {isAr ? "مميّز" : "Featured"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {isAr ? "ذكاء اصطناعي للطب" : "AI for Medicine"}
                    </span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground">
                      {isAr ? "12 دقائق قراءة" : "12 min read"}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-ink leading-[1.2] mb-4">
                    {isAr ? (
                      <>الدليل الشامل لاستخدام <span className="gold-text font-display italic">NotebookLM</span> لطلاب الطب 2026</>
                    ) : (
                      <>The Complete <span className="gold-text font-display italic">NotebookLM</span> Guide for Medical Students 2026</>
                    )}
                  </h3>

                  <ECGLine className="w-28 h-5 text-[var(--gold)] opacity-70 my-5" />

                  <p className="text-foreground/70 leading-[1.9] text-[1.02rem] mb-8 max-w-2xl">
                    {isAr
                      ? "أتقن NotebookLM خطوة بخطوة: نظّم محاضراتك الطبية، أنشئ Flashcards تلقائيًا، اختبارات MCQ، خرائط ذهنية وبودكاست — كل شيء من ملفاتك أنت."
                      : "Master NotebookLM step by step: organize your medical lectures, auto-generate flashcards, MCQ quizzes, mind maps, and podcasts — all from your own files."}
                  </p>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {(isAr
                      ? ["NotebookLM", "Flashcards", "MCQ", "بودكاست", "Mind Map", "تلخيص", "الذكاء الاصطناعي"]
                      : ["NotebookLM", "Flashcards", "MCQ Quizzes", "Podcast", "Mind Map", "Summarization", "AI Study"]
                    ).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium text-[var(--gold-deep)] border border-[var(--gold-soft)]/50"
                        style={{ background: "color-mix(in oklab,var(--gold) 7%,white)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-white font-semibold premium-shadow group-hover:scale-[1.02] transition-transform"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    {isAr ? "اقرأ الدليل الكامل" : "Read the Full Guide"}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 rtl:-scale-x-100">
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>

                {/* Right: visual info box */}
                <div className="lg:w-72 flex-shrink-0">
                  <div
                    className="rounded-2xl p-6 h-full border border-[var(--gold-soft)]/40"
                    style={{ background: "linear-gradient(150deg, color-mix(in oklab,var(--gold) 6%,white), var(--beige))" }}
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold-deep)] font-semibold mb-4">
                      {isAr ? "ما ستتعلمه" : "What you'll learn"}
                    </p>
                    <ul className="space-y-3">
                      {(isAr
                        ? [
                            "فهم واجهة NotebookLM الثلاثية",
                            "رفع المحاضرات الطبية وتنظيمها",
                            "إنشاء Flashcards واختبارات تلقائيًا",
                            "تحويل المصادر إلى بودكاست",
                            "بناء نظام مراجعة قبل الامتحان",
                          ]
                        : [
                            "Master the 3-panel interface",
                            "Upload & organize medical lectures",
                            "Auto-generate Flashcards & MCQs",
                            "Convert sources to podcast audio",
                            "Build a complete pre-exam revision system",
                          ]
                      ).map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/80">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-[var(--gold)] flex-shrink-0 mt-0.5">
                            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Mini ECG decoration */}
                    <ECGLine className="w-full h-5 text-[var(--gold)] opacity-40 mt-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Coming soon cards */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {(isAr
            ? [
                { title: "ملخصات طبية مركّزة", cat: "ملخصات", when: "قريبًا" },
                { title: "أفضل أدوات AI لطلاب الطب", cat: "أدوات AI", when: "قريبًا" },
                { title: "تقنيات المذاكرة المبنية على الأدلة", cat: "أدلة المذاكرة", when: "قريبًا" },
              ]
            : [
                { title: "High-Yield Medical Summaries", cat: "Summaries", when: "Coming Soon" },
                { title: "Best AI Tools for Medical Students", cat: "AI Tools", when: "Coming Soon" },
                { title: "Evidence-Based Study Techniques", cat: "Study Guides", when: "Coming Soon" },
              ]
          ).map((a) => (
            <div
              key={a.title}
              className="rounded-2xl border border-border/50 bg-card/80 p-5 soft-shadow flex items-start gap-4 opacity-70 cursor-default"
            >
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "var(--beige)", color: "var(--gold-deep)" }}
              >
                <HeartIcon className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-[var(--gold-deep)] font-medium mb-0.5">{a.cat}</p>
                <p className="text-sm font-semibold text-ink truncate">{a.title}</p>
                <p className="text-[0.68rem] text-muted-foreground mt-1">{a.when}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <ReadingProgress />
      <SiteHeader />

      <main>
        {/* ── Hero ── */}
        <Hero />

        {/* ── Navigation Cards / Hub ── */}
        <NavigationCards />

        {/* ── Featured Guides ── */}
        <FeaturedGuide />

        {/* ── Ad slot ── */}
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <AdSlot label="Sponsored" variant="compact" />
        </div>

        {/* ── About the Platform ── */}
        <AboutSection />

        {/* ── Creator ── */}
        <CreatorSection />

        {/* ── Related articles ── */}
        <RelatedArticles />

        {/* ── Newsletter ── */}
        <Newsletter />
      </main>

      <SiteFooter />
      <BackToTop />
    </div>
  );
}
