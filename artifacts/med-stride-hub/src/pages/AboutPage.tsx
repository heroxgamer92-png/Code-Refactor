import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumb } from "@/components/Breadcrumb";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <Breadcrumb items={[{ label: "الرئيسية", to: "/" }, { label: "عن المنصة" }]} />
        <h1 className="mt-6 text-4xl md:text-5xl font-bold text-ink leading-tight">
          عن <span className="gold-text font-display italic">zIAd&apos;s MED</span>
        </h1>
        <div className="gold-rule w-32 mt-6 mb-10" />

        <div className="article-prose space-y-6 text-foreground/85 leading-[1.95]">
          <p>
            <strong>zIAd&apos;s MED</strong> منصة تعليمية متخصصة تقدّم محتوى احترافي لطلاب الطب في الوطن العربي،
            بهدف تبسيط المفاهيم المعقدة وربط التعليم الطبي بأحدث أدوات الذكاء الاصطناعي.
          </p>
          <p>
            نؤمن أن دراسة الطب لا يجب أن تكون تجربة مرهقة. مع المصادر والأدوات الصحيحة، يمكن لكل طالب
            أن يبني نظام مذاكرة فعّال يوفّر الوقت ويزيد الفهم العميق.
          </p>

          <h2 className="text-2xl font-bold text-ink mt-12">رسالتنا</h2>
          <p>تقديم أدلة عملية، دقيقة، وموثوقة لطلاب الطب — بمعايير محتوى عالية وتصميم يحترم تجربة القارئ.</p>

          <h2 className="text-2xl font-bold text-ink mt-12">قيمنا</h2>
          <ul className="space-y-3">
            {[
              "الدقة العلمية وموثوقية المصادر.",
              "البساطة في الشرح بدون تبسيط مخل.",
              "احترام وقت القارئ وتجربته البصرية.",
              "تحديث مستمر للمحتوى مع تطوّر الأدوات.",
            ].map((v) => (
              <li key={v} className="flex items-start gap-3">
                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--gold)] flex-shrink-0" />
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
