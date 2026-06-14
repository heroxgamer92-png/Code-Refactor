import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useI18n } from "@/lib/i18n/I18nProvider";

type Status = "idle" | "sending" | "success" | "error";

function Field({
  label,
  error,
  ...rest
}: { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground/80 mb-2">{label}</label>
      <input
        {...rest}
        className={`w-full h-12 rounded-2xl px-4 bg-background border transition-colors focus:outline-none ${
          error
            ? "border-red-400/70 focus:border-red-400"
            : "border-border/70 focus:border-[var(--gold-soft)]"
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage() {
  const { t, locale } = useI18n();
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function validate(data: Record<string, string>) {
    const errs: Record<string, string> = {};
    if (!data.name || data.name.length < 2 || data.name.length > 100) errs.name = t.contact.eName;
    if (!data.email || !EMAIL_RE.test(data.email) || data.email.length > 255) errs.email = t.contact.eEmail;
    if (!data.subject || data.subject.length < 2 || data.subject.length > 200) errs.subject = t.contact.eSubject;
    if (!data.message || data.message.length < 10 || data.message.length > 5000) errs.message = t.contact.eMessage;
    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: (fd.get("name") as string)?.trim() ?? "",
      email: (fd.get("email") as string)?.trim().toLowerCase() ?? "",
      subject: (fd.get("subject") as string)?.trim() ?? "",
      message: (fd.get("message") as string)?.trim() ?? "",
    };

    const errs = validate(data);
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }
    setFieldErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });

      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        const body = await res.json().catch(() => ({}));
        if (body.error === "name_invalid") setFieldErrors({ name: t.contact.eName });
        else if (body.error === "email_invalid") setFieldErrors({ email: t.contact.eEmail });
        else if (body.error === "subject_invalid") setFieldErrors({ subject: t.contact.eSubject });
        else if (body.error === "message_invalid") setFieldErrors({ message: t.contact.eMessage });
        else setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <Breadcrumb items={[{ label: t.breadcrumb.home, to: "/" }, { label: t.contact.title }]} />

        <h1 className="mt-6 text-4xl md:text-5xl font-bold text-ink leading-tight">
          {t.contact.title}
        </h1>
        <div className="gold-rule w-32 mt-6 mb-8" />
        <p className="text-foreground/75 leading-[1.9] mb-10">{t.contact.intro}</p>

        {status === "success" ? (
          <div className="rounded-3xl border border-emerald-300/60 bg-emerald-50 dark:bg-emerald-950/30 dark:border-emerald-800/40 p-10 text-center card-shadow">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 text-white text-2xl"
              style={{ background: "var(--gradient-gold)" }}
            >
              ✓
            </div>
            <h2 className="text-xl font-bold text-ink mb-2">{t.contact.success}</h2>
            <p className="text-sm text-muted-foreground">{t.contact.privacy}</p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{ background: "var(--gradient-gold)" }}
            >
              {locale === "ar" ? "إرسال رسالة أخرى" : "Send another message"}
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-3xl border border-border/60 bg-card p-7 md:p-10 card-shadow"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label={t.contact.name}
                type="text"
                name="name"
                maxLength={100}
                autoComplete="name"
                error={fieldErrors.name}
              />
              <Field
                label={t.contact.email}
                type="email"
                name="email"
                maxLength={255}
                autoComplete="email"
                error={fieldErrors.email}
              />
            </div>

            <Field
              label={t.contact.subject}
              type="text"
              name="subject"
              maxLength={200}
              error={fieldErrors.subject}
            />

            <div>
              <label className="block text-sm font-medium text-foreground/80 mb-2">
                {t.contact.message}
              </label>
              <textarea
                name="message"
                rows={6}
                maxLength={5000}
                className={`w-full rounded-2xl px-4 py-3 bg-background border transition-colors focus:outline-none resize-none ${
                  fieldErrors.message
                    ? "border-red-400/70 focus:border-red-400"
                    : "border-border/70 focus:border-[var(--gold-soft)]"
                }`}
              />
              {fieldErrors.message && (
                <p className="mt-1.5 text-xs text-red-500">{fieldErrors.message}</p>
              )}
            </div>

            {status === "error" && (
              <div className="rounded-2xl border border-red-300/60 bg-red-50 dark:bg-red-950/30 dark:border-red-800/40 text-red-700 dark:text-red-300 px-5 py-4 text-sm flex items-start gap-3">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 flex-shrink-0 mt-0.5">
                  <circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" strokeLinecap="round" />
                </svg>
                <span>{t.contact.error}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold premium-shadow disabled:opacity-60 transition-all hover:scale-[1.02]"
                style={{ background: "var(--gradient-gold)" }}
              >
                {status === "sending" ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                    </svg>
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    {t.contact.send}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 rtl:-scale-x-100">
                      <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
              </button>
              <p className="text-xs text-muted-foreground/70 flex items-center gap-1.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-3.5 h-3.5 shrink-0">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinejoin="round" />
                </svg>
                {t.contact.privacy}
              </p>
            </div>
          </form>
        )}

        {/* Contact info cards */}
        <div className="mt-12 grid sm:grid-cols-2 gap-5">
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 6l-10 7L2 6" strokeLinecap="round" />
                </svg>
              ),
              label: locale === "ar" ? "البريد الإلكتروني" : "Email",
              value: "contact@ziadsmed.com",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-5 h-5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" strokeLinecap="round" />
                </svg>
              ),
              label: locale === "ar" ? "وقت الرد" : "Response time",
              value: locale === "ar" ? "١–٢ أيام عمل" : "1–2 business days",
            },
          ].map((c, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-5 rounded-2xl border border-border/60 bg-card/80 soft-shadow"
            >
              <span
                className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--gold-deep)] flex-shrink-0"
                style={{ background: "linear-gradient(135deg, color-mix(in oklab,var(--gold) 12%,var(--card)), var(--beige))" }}
              >
                {c.icon}
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-0.5">{c.label}</p>
                <p className="font-medium text-foreground/90">{c.value}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
