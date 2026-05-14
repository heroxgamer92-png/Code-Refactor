import { useState } from "react";

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";
  const enc = encodeURIComponent(url);
  const encT = encodeURIComponent(title);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const openShare = (e: React.MouseEvent<HTMLAnchorElement>, shareUrl: string) => {
    e.preventDefault();
    const w = 600, h = 540;
    const y = window.top ? (window.top.outerHeight - h) / 2 + (window.top.screenY ?? 0) : 0;
    const x = window.top ? (window.top.outerWidth - w) / 2 + (window.top.screenX ?? 0) : 0;
    window.open(shareUrl, "share-dialog", `toolbar=no,location=no,menubar=no,scrollbars=yes,resizable=yes,width=${w},height=${h},top=${y},left=${x}`);
  };

  const Btn = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={(e) => openShare(e, href)}
      className="w-10 h-10 rounded-full border border-border/70 flex items-center justify-center text-foreground/70 hover:text-[var(--gold-deep)] hover:border-[var(--gold-soft)] hover:-translate-y-0.5 transition-all"
    >
      {children}
    </a>
  );

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">شارك</span>
      <Btn label="X" href={`https://twitter.com/intent/tweet?url=${enc}&text=${encT}`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M18.244 2H21l-6.52 7.45L22 22h-6.84l-4.78-6.26L4.8 22H2l7.02-8.02L2 2h6.96l4.34 5.78L18.244 2zm-2.4 18h1.66L7.24 4h-1.7l10.305 16z"/></svg>
      </Btn>
      <Btn label="Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${enc}&quote=${encT}`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M13 22v-8h3l1-4h-4V7.5C13 6.4 13.4 6 14.5 6H17V2.2C16.4 2.1 15 2 13.8 2 11 2 9 3.7 9 7v3H6v4h3v8h4z"/></svg>
      </Btn>
      <Btn label="WhatsApp" href={`https://wa.me/?text=${encT}%20${enc}`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M20 3.5A11 11 0 0 0 3.2 17.6L2 22l4.5-1.2A11 11 0 1 0 20 3.5zM12 20a8 8 0 0 1-4.1-1.1l-.3-.2-2.7.7.7-2.6-.2-.3A8 8 0 1 1 20 12a8 8 0 0 1-8 8zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.1-.7.8-.8.9-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2a.4.4 0 0 0 0-.4l-.8-2c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-1 2.3 5.3 5.3 0 0 0 1.1 2.8c.1.2 2 3 4.8 4.2a5.4 5.4 0 0 0 3 .6 2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c-.1-.2-.3-.2-.5-.3z"/></svg>
      </Btn>
      <Btn label="LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc}`}>
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.1a4.2 4.2 0 0 1 3.8-2.1c4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2 1.4-2 2.9V21h-4z"/></svg>
      </Btn>
      <button
        onClick={copy}
        aria-label="نسخ الرابط"
        className="inline-flex items-center gap-2 px-4 h-10 rounded-full border border-border/70 text-sm text-foreground/80 hover:border-[var(--gold-soft)] hover:text-[var(--gold-deep)] transition-colors"
      >
        {copied ? "✓ تم النسخ" : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="w-4 h-4">
              <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            نسخ الرابط
          </>
        )}
      </button>
    </div>
  );
}
