import { useI18n } from "@/lib/i18n/I18nProvider";
import { ECGLine, HeartIcon } from "./MedicalDecor";

export function CreatorSection() {
  const { t, locale } = useI18n();
  const isAr = locale === "ar";

  return (
    <section id="creator" className="relative scroll-mt-24 py-24 lg:py-32 overflow-hidden" style={{ background: "var(--gradient-soft)" }}>
      {/* Decorative blob */}
      <div
        aria-hidden
        className="absolute -top-24 start-[10%] w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--gold-soft), transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-3">
            {isAr ? "عن المنشئ" : "About the Creator"}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">
            {isAr ? "من أنا؟" : "Who's Behind This?"}
          </h2>
          <div className="gold-rule w-28 mx-auto mt-6" />
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative rounded-[2rem] border border-[var(--gold-soft)]/40 bg-card overflow-hidden card-shadow">
            {/* Top gold bar */}
            <div className="h-1.5 w-full" style={{ background: "var(--gradient-gold)" }} />

            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div
                    className="w-28 h-28 md:w-36 md:h-36 rounded-2xl flex items-center justify-center text-white text-4xl md:text-5xl font-bold font-display"
                    style={{ background: "var(--gradient-gold)" }}
                  >
                    ز
                  </div>
                  {/* Status badge */}
                  <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-gold" />
                    {isAr ? "محتوى نشط" : "Actively publishing"}
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1 text-center md:text-start">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold-deep)] font-semibold mb-1">
                    {isAr ? "المؤسس والكاتب الرئيسي" : "Founder & Lead Writer"}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-ink mb-1">
                    {isAr ? "د. زياد" : "Dr. Ziad"}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {isAr ? "طبيب · مطوّر محتوى طبي · متخصص في AI للتعليم" : "Physician · Medical Content Creator · AI in Education"}
                  </p>

                  <ECGLine className="w-24 h-5 text-[var(--gold)] opacity-70 mb-6 mx-auto md:mx-0" />

                  <p className="text-foreground/80 leading-[1.95] text-[1.02rem] mb-4">
                    {isAr
                      ? "أنا زياد، طبيب ومهتم بتقاطع التعليم الطبي مع أدوات الذكاء الاصطناعي. أسّست zIAd's MED لأن التعليم الطبي يستحق أدوات أفضل وتجربة أجمل."
                      : "I'm Ziad, a physician passionate about the intersection of medical education and AI tools. I founded zIAd's MED because medical students deserve better tools and a more beautiful learning experience."}
                  </p>
                  <p className="text-foreground/75 leading-[1.95] text-[1.02rem]">
                    {isAr
                      ? "أكتب أدلة عملية وشاملة تساعد طلاب الطب على الدراسة الذكية، وتنظيم المعلومات، وتحويل المصادر المتفرقة إلى أنظمة مذاكرة متكاملة باستخدام أحدث تقنيات الذكاء الاصطناعي."
                      : "I write practical, comprehensive guides that help medical students study smarter, organize information, and transform scattered resources into complete study systems using the latest AI technology."}
                  </p>

                  {/* Tags */}
                  <div className="mt-6 flex flex-wrap gap-2 justify-center md:justify-start">
                    {(isAr
                      ? ["طب بشري", "AI في التعليم", "NotebookLM", "تجربة المستخدم", "محتوى عربي"]
                      : ["Medicine", "AI in Education", "NotebookLM", "UX Design", "Arabic Content"]
                    ).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-medium text-[var(--gold-deep)] border border-[var(--gold-soft)]/50"
                        style={{ background: "color-mix(in oklab,var(--gold) 8%,var(--card))" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom social links */}
              <div className="mt-10 pt-7 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                  {isAr ? "تواصل معنا على وسائل التواصل الاجتماعي" : "Follow for new guides & articles"}
                </p>
                <div className="flex gap-3">
                  {[
                    { n: "X / Twitter", path: "M18.244 2H21l-6.52 7.45L22 22h-6.84l-4.78-6.26L4.8 22H2l7.02-8.02L2 2h6.96l4.34 5.78L18.244 2z" },
                    { n: "Instagram", path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm5.5-3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" },
                    { n: "YouTube", path: "M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" },
                  ].map((s) => (
                    <a
                      key={s.n}
                      href="#"
                      aria-label={s.n}
                      className="w-9 h-9 rounded-full border border-border/70 flex items-center justify-center text-foreground/60 hover:text-[var(--gold-deep)] hover:border-[var(--gold-soft)] transition-colors"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                        <path d={s.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative heart */}
            <HeartIcon className="absolute bottom-6 end-8 w-12 h-12 text-[var(--gold-soft)] opacity-10 pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
