export function AuthorCard() {
  return (
    <aside className="my-16 rounded-3xl border border-border/60 bg-card p-7 md:p-9 card-shadow flex flex-col md:flex-row items-start gap-6">
      <div
        className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold font-display flex-shrink-0"
        style={{ background: "var(--gradient-gold)" }}
      >
        ز
      </div>
      <div className="flex-1">
        <p className="text-xs uppercase tracking-[0.25em] text-[var(--gold-deep)] font-medium">عن الكاتب</p>
        <h3 className="mt-1 text-xl font-bold text-ink">د. زياد — مؤسس zIAd's MED</h3>
        <p className="mt-3 text-foreground/75 leading-[1.9] text-[0.95rem]">
          طبيب ومهتم بتقاطع التعليم الطبي مع أدوات الذكاء الاصطناعي. أكتب أدلة عملية تساعد طلاب الطب
          على الدراسة الذكية، وتنظيم المعلومات، وتحويل المصادر المتفرقة إلى أنظمة مذاكرة فعّالة.
        </p>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            محتوى مراجَع طبيًا
          </span>
          <span>•</span>
          <span>+50 مقال تعليمي</span>
        </div>
      </div>
    </aside>
  );
}
