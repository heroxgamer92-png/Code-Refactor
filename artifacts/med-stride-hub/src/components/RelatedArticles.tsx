import r1 from "@/assets/related-1.jpg";
import r2 from "@/assets/related-2.jpg";
import r3 from "@/assets/related-3.jpg";
import r4 from "@/assets/related-4.jpg";
import r5 from "@/assets/related-5.jpg";
import r6 from "@/assets/related-6.jpg";
import h2 from "@/assets/hero-2.jpg";
import h3 from "@/assets/hero-3.jpg";
import h4 from "@/assets/hero-4.jpg";
import pres from "@/assets/presentation.jpg";
import summ from "@/assets/summarize.jpg";
import study from "@/assets/study.jpg";

const articles = [
  { img: r1, title: "NotebookLM — الموقع الرسمي من Google", desc: "تعرّف على الأداة الرسمية وميزاتها مباشرة من Google.", url: "https://notebooklm.google.com/" },
  { img: r2, title: "How AI Is Transforming Medical Education", desc: "تقرير من AAMC حول دور الذكاء الاصطناعي في تعليم الطب.", url: "https://www.aamc.org/news/how-ai-transforming-medical-education" },
  { img: r3, title: "Artificial Intelligence in Healthcare — Nature", desc: "دراسة شاملة من مجلة Nature حول تطبيقات AI في الرعاية الصحية.", url: "https://www.nature.com/articles/s41746-020-00376-2" },
  { img: r4, title: "ChatGPT in Medical Education — NEJM AI", desc: "مقال من New England Journal of Medicine حول استخدام نماذج اللغة في الطب.", url: "https://ai.nejm.org/doi/full/10.1056/AIp2300031" },
  { img: r5, title: "Active Recall & Spaced Repetition for Med Students", desc: "دليل عملي من Osmosis لأقوى تقنيات الدراسة الطبية.", url: "https://www.osmosis.org/learn/Active_recall_and_spaced_repetition" },
  { img: r6, title: "Best Study Apps for Medical Students", desc: "قائمة Medscape بأفضل التطبيقات لطلاب الطب.", url: "https://www.medscape.com/viewarticle/best-medical-student-apps" },
  { img: h2, title: "Anki for Medical School — Complete Guide", desc: "دليل شامل من AnKing لاستخدام Anki في كلية الطب.", url: "https://www.ankipalace.com/manual" },
  { img: h3, title: "Time Management for Medical Students", desc: "نصائح عملية من Kaplan لإدارة الوقت في كلية الطب.", url: "https://www.kaptest.com/study/usmle/time-management-tips-for-medical-students/" },
  { img: h4, title: "AI Tools Every Student Should Know", desc: "مقال من MIT Technology Review عن أدوات AI للطلاب.", url: "https://www.technologyreview.com/2023/12/19/1084505/generative-ai-school-students/" },
  { img: pres, title: "How to Read a Medical Paper Effectively", desc: "دليل من BMJ لقراءة الأبحاث الطبية باحترافية.", url: "https://www.bmj.com/about-bmj/resources-readers/publications/how-read-paper" },
  { img: summ, title: "Note-Taking Methods for Medical Students", desc: "مقارنة بين أفضل طرق تدوين الملاحظات من KevinMD.", url: "https://www.kevinmd.com/2021/05/the-best-note-taking-methods-for-medical-students.html" },
  { img: study, title: "Burnout Prevention in Medical School", desc: "نصائح من Mayo Clinic للوقاية من الإرهاق الدراسي.", url: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/burnout/art-20046642" },
];

export function RelatedArticles() {
  return (
    <section id="related" className="py-24 bg-gradient-to-b from-white to-[var(--beige)]/40 border-t border-border/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-deep)] font-medium mb-3">
            مكتبة المعرفة
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-ink">مقالات ومصادر مختارة</h2>
          <p className="mt-4 text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            مجموعة منتقاة من مصادر عالمية موثوقة في الطب، التعليم، والذكاء الاصطناعي.
          </p>
          <div className="gold-rule w-32 mx-auto mt-6" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((a, i) => (
            <a
              key={i}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="group rounded-2xl bg-white border border-border/60 overflow-hidden card-shadow hover:premium-shadow transition-all duration-500 hover:-translate-y-1 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[var(--beige)]">
                <img src={a.img} alt={a.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-bold text-ink leading-snug group-hover:text-[var(--gold-deep)] transition-colors">
                  {a.title}
                </h3>
                <p className="mt-2.5 text-sm text-foreground/70 leading-relaxed flex-1">{a.desc}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold-deep)]">
                  اقرأ المقال
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 -scale-x-100 group-hover:translate-x-[-3px] transition-transform">
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
