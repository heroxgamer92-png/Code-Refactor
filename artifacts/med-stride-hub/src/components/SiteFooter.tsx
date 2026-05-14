import { Link } from "wouter";
import { HeartIcon } from "./MedicalDecor";

export function SiteFooter() {
  return (
    <footer className="text-white/85" style={{ background: "oklch(0.16 0.012 250)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "var(--gradient-gold)" }}>
                <HeartIcon className="w-5 h-5" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-base text-white">
                  zIAd&apos;s <span className="gold-text font-display italic">MED</span>
                </span>
                <span className="text-[0.6rem] tracking-[0.25em] text-white/50 uppercase mt-0.5">
                  Premium Medical Learning
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/60 leading-relaxed max-w-md">
              منصة تعليمية مميزة تساعد طلاب الطب على التعلّم بذكاء وتنظيم باستخدام أحدث أدوات الذكاء الاصطناعي.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">روابط</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-[var(--gold)] transition-colors">الرئيسية</Link></li>
              <li><Link href="/about" className="hover:text-[var(--gold)] transition-colors">عن المنصة</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--gold)] transition-colors">تواصل معنا</Link></li>
              <li><Link href="/privacy" className="hover:text-[var(--gold)] transition-colors">سياسة الخصوصية</Link></li>
              <li><Link href="/terms" className="hover:text-[var(--gold)] transition-colors">شروط الاستخدام</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">تابعنا</h4>
            <div className="flex gap-3">
              {[
                { n: "X", d: "M18.244 2H21l-6.52 7.45L22 22h-6.84l-4.78-6.26L4.8 22H2l7.02-8.02L2 2h6.96l4.34 5.78L18.244 2z" },
                { n: "Instagram", d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm5.5-3.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" },
                { n: "YouTube", d: "M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5A3 3 0 0 0 2.4 7.2 31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" },
                { n: "LinkedIn", d: "M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.1a4.2 4.2 0 0 1 3.8-2.1c4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V21h-4z" },
              ].map((s) => (
                <a key={s.n} href="#" aria-label={s.n} className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><path d={s.d}/></svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>© 2026 zIAd&apos;s MED. جميع الحقوق محفوظة.</p>
          <p>صُمّم بعناية لطلاب الطب في الوطن العربي.</p>
        </div>
      </div>
    </footer>
  );
}
