import { Link } from "wouter";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function NotFound() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold gold-text font-display">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t.notFound.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t.notFound.body}
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            style={{ background: "var(--gradient-gold)" }}
          >
            {t.notFound.backHome}
          </Link>
        </div>
      </div>
    </div>
  );
}
