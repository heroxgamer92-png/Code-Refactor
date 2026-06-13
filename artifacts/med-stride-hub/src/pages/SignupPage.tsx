import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth/AuthContext";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function SignupPage() {
  const { register, user } = useAuth();
  const { t } = useI18n();
  const [, navigate] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (user) navigate("/dashboard"); }, [user, navigate]);

  const errorMap: Record<string, string> = {
    email_taken: t.signup.errEmailTaken,
    name_invalid: t.signup.errNameInvalid,
    email_invalid: t.signup.errEmailInvalid,
    password_invalid: t.signup.errPasswordInvalid,
    server_error: t.signup.errServer,
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (password !== confirm) { setError(t.signup.errMismatch); return; }
    if (password.length < 6) { setError(t.signup.errPasswordShort); return; }
    setLoading(true);
    try {
      const { user: u } = await register(name.trim(), email.trim(), password);
      const welcome = { show: true, isNew: true, isOwner: u.role === "owner", userName: u.name };
      sessionStorage.setItem("zm_welcome", JSON.stringify(welcome));
      navigate("/dashboard");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "server_error";
      setError(errorMap[msg] ?? t.signup.errFallback);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <GoldBackdrop />
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <Link href="/" className="flex items-center justify-center gap-2.5 mb-8">
            <span className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold text-lg" style={{ background: "var(--gradient-gold)" }}>
              A<sup style={{ fontSize: "0.55em", verticalAlign: "super", lineHeight: 0 }}>+</sup>
            </span>
            <div>
              <div className="font-bold text-ink text-xl">
                Easy{" "}
                <span className="font-display italic" style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  A<sup style={{ fontSize: "0.6em", verticalAlign: "super", lineHeight: 0 }}>+</sup>
                </span>
              </div>
              <div className="text-[0.58rem] tracking-[0.25em] text-muted-foreground uppercase">{t.signup.tagline}</div>
            </div>
          </Link>

          <div className="rounded-3xl border border-border/60 bg-card shadow-xl p-8">
            <h1 className="text-2xl font-bold text-ink mb-1">{t.signup.title}</h1>
            <p className="text-sm text-muted-foreground mb-7">{t.signup.subtitle}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">{t.signup.nameLabel}</label>
                <input
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  required autoFocus placeholder={t.signup.namePlaceholder}
                  className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">{t.signup.emailLabel}</label>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  required autoComplete="email" placeholder={t.signup.emailPlaceholder}
                  className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">{t.signup.passwordLabel}</label>
                <input
                  type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  required autoComplete="new-password" placeholder={t.signup.passwordPlaceholder}
                  className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-1.5">{t.signup.confirmLabel}</label>
                <input
                  type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)}
                  required autoComplete="new-password" placeholder={t.signup.confirmPlaceholder}
                  className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                />
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 px-4 py-3 text-sm text-red-600 dark:text-red-400">
                  {error}
                </div>
              )}

              <button
                type="submit" disabled={loading}
                className="w-full h-11 rounded-xl text-white font-semibold disabled:opacity-60 transition-all hover:scale-[1.01] active:scale-95"
                style={{ background: "var(--gradient-gold)" }}
              >
                {loading ? t.signup.submitting : t.signup.submit}
              </button>
            </form>

            <div className="my-6 h-px bg-border/40" />

            <p className="text-center text-sm text-muted-foreground">
              {t.signup.haveAccount}{" "}
              <Link href="/login" className="text-[var(--gold-deep)] font-medium hover:underline">{t.signup.signIn}</Link>
            </p>
          </div>

          <p className="text-center text-xs text-muted-foreground/50 mt-6">
            {t.signup.agreePrefix}{" "}
            <Link href="/terms" className="hover:underline">{t.signup.terms}</Link> {t.signup.and}{" "}
            <Link href="/privacy" className="hover:underline">{t.signup.privacy}</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
