import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumb } from "@/components/Breadcrumb";

export function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-16 lg:py-24 article-prose">
        <Breadcrumb items={[{ label: "الرئيسية", to: "/" }, { label: "سياسة الخصوصية" }]} />
        <h1 className="mt-6 text-4xl font-bold text-ink">سياسة الخصوصية</h1>
        <div className="gold-rule w-32 mt-6 mb-8" />
        <p className="text-sm text-muted-foreground">آخر تحديث: 12 مايو 2026</p>

        <h2 className="text-2xl font-bold text-ink mt-10">المعلومات التي نجمعها</h2>
        <p>قد نجمع بيانات أساسية مثل البريد الإلكتروني (عند الاشتراك في النشرة) وبيانات الاستخدام المجهولة لتحسين تجربة المستخدم.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">ملفات تعريف الارتباط</h2>
        <p>نستخدم cookies لتحسين تجربة التصفح وتحليلات حركة المرور. يمكنك إيقافها من إعدادات متصفحك.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">الإعلانات</h2>
        <p>قد تظهر في الموقع إعلانات من Google AdSense وفقًا لسياسات Google. لا نشارك بياناتك الشخصية مع أي معلن.</p>

        <h2 className="text-2xl font-bold text-ink mt-10">حقوقك</h2>
        <p>يحق لك طلب حذف بياناتك في أي وقت بالتواصل معنا عبر صفحة <a href="/contact">التواصل</a>.</p>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
