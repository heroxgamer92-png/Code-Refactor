import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { GoldBackdrop } from "@/components/GoldBackdrop";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-4xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-4">About</p>
        <h1 className="text-4xl md:text-5xl font-bold text-ink leading-tight mb-2">
          About{" "}
          <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Easy A⁺
          </span>
        </h1>
        <div className="h-px w-24 mt-6 mb-10" style={{ background: "var(--gradient-gold)" }} />

        <div className="space-y-8 text-foreground/80 leading-relaxed">
          <p className="text-lg">
            <strong className="text-ink">Easy A⁺</strong> is an AI-powered academic platform built specifically for Medical and Engineering students — designed to make deep learning more accessible, efficient, and effective.
          </p>
          <p>
            We believe studying shouldn't feel overwhelming. With the right tools and the right guidance, every student can build a study system that actually works — one that saves time, builds real understanding, and walks you into every exam with confidence.
          </p>

          <div className="rounded-2xl border border-[var(--gold-soft)]/40 p-6 md:p-8"
            style={{ background: "color-mix(in oklab,var(--gold) 5%,var(--beige))" }}>
            <h2 className="text-xl font-bold text-ink mb-4">Our Mission</h2>
            <p>
              To give every Medical and Engineering student access to intelligent study tools that rival what the world's top students use — at a price that makes sense for students.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-ink pt-4">What We're Building</h2>
          <p>
            Easy A⁺ is more than a study app. It's a platform that grows with you — from your first semester to your final exams. We're building AI Study Flow, Smart Study Planner, Study Twin, and Exam Panic Mode to give you a complete academic edge.
          </p>

          <h2 className="text-2xl font-bold text-ink pt-4">Our Values</h2>
          <ul className="space-y-4">
            {[
              ["Scientific accuracy", "Every piece of content and every AI output is held to the standard of being genuinely useful for a student's academic success."],
              ["Student-first pricing", "Premium tools shouldn't cost a fortune. We've priced Easy A⁺ to be accessible to students worldwide."],
              ["Privacy by design", "Your study data is yours. We never sell it, never share it, and you can delete it anytime."],
              ["Continuous improvement", "Easy A⁺ evolves alongside the tools, techniques, and curricula our students use."],
            ].map(([title, desc]) => (
              <li key={title} className="flex items-start gap-4">
                <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ background: "var(--gradient-gold)" }} />
                <div>
                  <strong className="text-ink">{title}.</strong>{" "}
                  <span className="text-muted-foreground">{desc}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-border/60 pt-8 text-sm text-muted-foreground">
            <p>Easy A⁺ — Built for students who want more than average results.</p>
          </div>
        </div>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
