import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useI18n } from "@/lib/i18n/I18nProvider";

type Status = "idle" | "sending" | "success" | "error";

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground/80 mb-2">{label}</label>
      <input
        required
        {...rest}
        className="w-full h-11 rounded-full px-4 bg-background border border-border/70 focus:outline-none focus:border-[var(--gold-soft)]"
      />
    </div>
  );
}

export function ContactPage() {
  const { t } = useI18n();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") as string)?.trim();
    const email = (fd.get("email") as string)?.trim();
    const subject = (fd.get("subject") as string)?.trim();
    const message = (fd.get("message") as string)?.trim();

    if (!name || name.length < 2 || name.length > 100) { setStatus("error"); setErrorMsg(t.contact.eName); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) { setStatus("error"); setErrorMsg(t.contact.eEmail); return; }
    if (!subject || subject.length < 2 || subject.length > 200) { setStatus("error"); setErrorMsg(t.contact.eSubject); return; }
    if (!message || message.length < 10 || message.length > 5000) { setStatus("error"); setErrorMsg(t.contact.eMessage); return; }

    setStatus("sending");
    setErrorMsg("");
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    (e.target as HTMLFormElement).reset();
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

        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-3xl border border-border/60 bg-card p-7 md:p-10 card-shadow">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label={t.contact.name} type="text" name="name" maxLength={100} />
            <Field label={t.contact.email} type="email" name="email" maxLength={255} />
          </div>
          <Field label={t.contact.subject} type="text" name="subject" maxLength={200} />
          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">{t.contact.message}</label>
            <textarea
              required
              name="message"
              rows={5}
              minLength={10}
              maxLength={5000}
              className="w-full rounded-2xl px-4 py-3 bg-background border border-border/70 focus:outline-none focus:border-[var(--gold-soft)] resize-none"
            />
          </div>

          {status === "error" && (
            <div className="rounded-xl border border-red-300/60 bg-red-50 text-red-700 px-4 py-3 text-sm">{errorMsg}</div>
          )}
          {status === "success" && (
            <div className="rounded-xl border border-emerald-300/60 bg-emerald-50 text-emerald-700 px-4 py-3 text-sm">{t.contact.success}</div>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full sm:w-auto px-7 py-3 rounded-full text-white font-semibold premium-shadow disabled:opacity-70"
            style={{ background: "var(--gradient-gold)" }}
          >
            {status === "sending" ? t.contact.sending : t.contact.send}
          </button>

          <p className="text-xs text-foreground/55 mt-2">{t.contact.privacy}</p>
        </form>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
