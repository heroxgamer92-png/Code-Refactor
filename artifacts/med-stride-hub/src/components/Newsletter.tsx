import { useState } from "react";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section className="py-20 border-t border-border/60" style={{ background: "var(--gradient-soft)" }}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold-deep)] font-medium mb-3">
          النشرة البريدية
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-ink leading-tight">
          اشترك في <span className="gold-text font-display italic">zIAd's MED</span>
        </h2>
        <p className="mt-4 text-foreground/70 leading-relaxed">
          مقالات ودروس مختارة بعناية لمساعدتك على الدراسة الذكية — مرة واحدة أسبوعيًا، بدون إزعاج.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email) setDone(true);
          }}
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="بريدك الإلكتروني"
            className="flex-1 h-12 rounded-full px-5 bg-card border border-border/70 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[var(--gold-soft)]"
          />
          <button
            type="submit"
            className="h-12 px-7 rounded-full text-white font-semibold premium-shadow hover:scale-[1.02] transition-transform"
            style={{ background: "var(--gradient-gold)" }}
          >
            {done ? "شكرًا لك ✓" : "اشترك الآن"}
          </button>
        </form>
        <p className="mt-4 text-xs text-muted-foreground">نحترم خصوصيتك — يمكنك إلغاء الاشتراك في أي وقت.</p>
      </div>
    </section>
  );
}
