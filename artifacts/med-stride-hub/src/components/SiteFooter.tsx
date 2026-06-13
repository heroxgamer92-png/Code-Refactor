import { Link } from "wouter";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="text-white/85" style={{ background: "oklch(0.16 0.012 250)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-base flex-shrink-0" style={{ background: "var(--gradient-gold)" }}>
                A<sup style={{ fontSize: "0.55em", verticalAlign: "super", lineHeight: 0 }}>+</sup>
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-base text-white">
                  Easy <span className="font-display" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    A<sup style={{ fontSize: "0.6em", verticalAlign: "super", lineHeight: 0 }}>+</sup>
                  </span>
                </span>
                <span className="text-[0.6rem] tracking-[0.25em] text-white/50 uppercase mt-0.5">
                  AI Study Platform
                </span>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/60 leading-relaxed max-w-md">
              An AI-powered academic platform helping Medical and Engineering students study smarter, stay organized, and achieve the grades they deserve.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-[var(--gold)] transition-colors">Home</Link></li>
              <li><Link href="/premium" className="hover:text-[var(--gold)] transition-colors">Premium</Link></li>
              <li><Link href="/about" className="hover:text-[var(--gold)] transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--gold)] transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-[var(--gold)] transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[var(--gold)] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">Tools</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/study-flow" className="hover:text-[var(--gold)] transition-colors">AI Study Flow</Link></li>
              <li><Link href="/study-planner" className="hover:text-[var(--gold)] transition-colors">Smart Planner</Link></li>
              <li><Link href="/study-twin" className="hover:text-[var(--gold)] transition-colors">Study Twin</Link></li>
              <li><Link href="/exam-panic" className="hover:text-[var(--gold)] transition-colors">Exam Panic Mode</Link></li>
              <li><Link href="/flashcards" className="hover:text-[var(--gold)] transition-colors">Flashcards</Link></li>
              <li><Link href="/forum" className="hover:text-[var(--gold)] transition-colors">Community Forum</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <p>© {year} Easy A⁺. All rights reserved.</p>
          <p>Built for Medical &amp; Engineering students worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
