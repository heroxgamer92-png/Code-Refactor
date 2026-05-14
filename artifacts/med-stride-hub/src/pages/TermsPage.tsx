import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumb } from "@/components/Breadcrumb";

export function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-16 lg:py-24 article-prose">
        <Breadcrumb items={[{ label: "الرئيسية", to: "/" }, { label: "شروط الاستخدام" }]} />
        <h1 className="mt-6 text-4xl font-bold text-ink">شروط الاستخدام</h1>
        <div className="gold-rule w-32 mt-6 mb-8" />
        <p className="text-sm text-muted-foreground">آخر تحديث: 12 مايو 2026</p>

        <h2 className="text-2xl font-bold text-ink mt-10">طبيعة المحتوى</h2>
        <p>محتوى zIAd&apos;s MED تعليمي بحت ولا يُعتبر بديلًا عن الاستشارة الطبية المتخصصة أو القرارات السريرية.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">الملكية الفكرية</h2>
        <p>جميع المقالات والتصاميم محمية بحقوق النشر. يُسمح بالاقتباس مع الإشارة الواضحة للمصدر.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">الاستخدام المقبول</h2>
        <p>يُمنع استخدام المحتوى لأي غرض ضار أو غير قانوني، أو إعادة نشره دون إذن مسبق.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">التعديلات</h2>
        <p>نحتفظ بحق تحديث هذه الشروط في أي وقت، وسننشر التحديثات على هذه الصفحة.</p>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
