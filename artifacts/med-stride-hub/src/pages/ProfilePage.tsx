import { useState, useRef } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GoldBackdrop } from "@/components/GoldBackdrop";
import { useAuth, getToken } from "@/lib/auth/AuthContext";
import { CameraIcon, CrownIcon } from "@/components/ToolIcons";
import { useI18n } from "@/lib/i18n/I18nProvider";
import type { Translations } from "@/lib/i18n/translations";

/* ── Avatar upload helper ──────────────────────────────── */
function resizeImage(file: File, maxPx = 300, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, maxPx / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Image load failed")); };
    img.src = url;
  });
}

/* ── Account type badge ────────────────────────────────── */
function AccountBadge({ role, premiumPlan }: { role: string; premiumPlan?: string | null }) {
  const { t } = useI18n();
  if (role === "owner") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white"
        style={{ background: "var(--gradient-gold)" }}>
        <CrownIcon className="w-3 h-3" />
        {t.profile.badgeOwner}
      </span>
    );
  }
  if (premiumPlan === "lifetime") return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white" style={{ background: "var(--gradient-gold)" }}>{t.profile.badgeLifetime}</span>;
  if (premiumPlan === "monthly") return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white bg-amber-500">{t.profile.badgeMonthly}</span>;
  if (premiumPlan === "yearly") return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-white bg-amber-600">{t.profile.badgeYearly}</span>;
  return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-border/60 text-muted-foreground bg-muted/40">{t.profile.badgeFree}</span>;
}

function accountTypeLabel(t: Translations, role: string, premiumPlan?: string | null): string {
  if (role === "owner") return t.profile.typeOwner;
  if (premiumPlan === "lifetime") return t.profile.typeLifetime;
  if (premiumPlan === "yearly") return t.profile.typeYearly;
  if (premiumPlan === "monthly") return t.profile.typeMonthly;
  return t.profile.typeFree;
}

/* ── Avatar component ──────────────────────────────────── */
function Avatar({ src, initials, size = 96 }: { src?: string; initials: string; size?: number }) {
  if (src) {
    return (
      <img src={src} alt="Profile" className="rounded-full object-cover border-2 border-[var(--gold-soft)]/60"
        style={{ width: size, height: size }} />
    );
  }
  return (
    <span className="rounded-full flex items-center justify-center border-2 border-[var(--gold-soft)]/60 text-white font-bold flex-shrink-0"
      style={{ width: size, height: size, background: "var(--gradient-gold)", fontSize: size * 0.32 }}>
      {initials}
    </span>
  );
}

/* ── Main Profile Page ─────────────────────────────────── */
export function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const { t, locale } = useI18n();
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name ?? "");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [saveOk, setSaveOk] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState("");
  const [uploadOk, setUploadOk] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) { setSaveOk(false); setSaveMsg(t.profile.msgNameShort); return; }
    setSaving(true); setSaveMsg("");
    try {
      const r = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (r.ok) {
        await refreshUser();
        setEditMode(false);
        setSaveOk(true);
        setSaveMsg(t.profile.msgUpdated);
        setTimeout(() => setSaveMsg(""), 3000);
      } else {
        setSaveOk(false);
        setSaveMsg(t.profile.msgUpdateFail);
      }
    } catch {
      setSaveOk(false);
      setSaveMsg(t.profile.msgConnError);
    } finally {
      setSaving(false);
    }
  }

  async function handleAvatarSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { setUploadOk(false); setUploadMsg(t.profile.msgSelectImage); return; }
    setUploading(true); setUploadMsg("");
    try {
      const base64 = await resizeImage(file);
      if (base64.length > 300_000) { setUploadOk(false); setUploadMsg(t.profile.msgImageTooLarge); setUploading(false); return; }
      const r = await fetch("/api/user/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
        body: JSON.stringify({ avatar: base64 }),
      });
      if (r.ok) {
        await refreshUser();
        setUploadOk(true);
        setUploadMsg(t.profile.msgPhotoUpdated);
        setTimeout(() => setUploadMsg(""), 3000);
      } else {
        setUploadOk(false);
        setUploadMsg(t.profile.msgUploadFail);
      }
    } catch {
      setUploadOk(false);
      setUploadMsg(t.profile.msgConnError);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleRemoveAvatar() {
    if (!user?.avatar_url) return;
    setUploading(true);
    try {
      const r = await fetch("/api/user/avatar", {
        method: "DELETE",
        headers: { Authorization: `Bearer ${getToken()}` },
      });
      if (r.ok) { await refreshUser(); setUploadOk(true); setUploadMsg(t.profile.msgPhotoRemoved); setTimeout(() => setUploadMsg(""), 3000); }
    } catch {}
    finally { setUploading(false); }
  }

  return (
    <div className="min-h-screen bg-background">
      <GoldBackdrop />
      <SiteHeader />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.32em] text-[var(--gold-deep)] font-semibold mb-2">{t.profile.eyebrow}</p>
          <h1 className="text-3xl font-bold text-ink">{t.profile.title}</h1>
        </div>

        {/* Profile card */}
        <div className="rounded-3xl border border-border/60 bg-card overflow-hidden card-shadow">
          <div className="h-1.5" style={{ background: "var(--gradient-gold)" }} />

          <div className="p-8">
            {/* Avatar section */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
              <div className="relative flex-shrink-0">
                <Avatar src={user.avatar_url} initials={initials} size={96} />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  title={t.profile.changePhoto}
                  className="absolute -bottom-1 -end-1 w-8 h-8 rounded-full border-2 border-background flex items-center justify-center text-white transition-all hover:scale-110 disabled:opacity-50"
                  style={{ background: "var(--gradient-gold)" }}>
                  {uploading
                    ? <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.2" /><path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" /></svg>
                    : <CameraIcon className="w-3.5 h-3.5" />}
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarSelect} />
              </div>

              <div className="text-center sm:text-start flex-1 min-w-0">
                <h2 className="text-xl font-bold text-ink mb-1 truncate">{user.name}</h2>
                <p className="text-sm text-muted-foreground mb-3 truncate">{user.email}</p>
                <AccountBadge role={user.role} premiumPlan={user.premium_plan} />
              </div>
            </div>

            {uploadMsg && (
              <div className={`mb-5 px-4 py-2.5 rounded-xl text-sm ${uploadOk ? "bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800" : "bg-red-50 dark:bg-red-950/20 text-red-600 border border-red-200"}`}>
                {uploadMsg}
              </div>
            )}

            {/* Info fields */}
            <div className="space-y-4 mb-6">
              {[
                { label: t.profile.fullName, value: user.name },
                { label: t.profile.emailAddress, value: user.email },
                { label: t.profile.accountType, value: accountTypeLabel(t, user.role, user.premium_plan) },
                {
                  label: t.profile.memberSince,
                  value: user.created_at
                    ? new Date(user.created_at).toLocaleDateString(locale === "ar" ? "ar" : "en-US", { year: "numeric", month: "long", day: "numeric" })
                    : t.profile.notAvailable
                },
              ].map((field) => (
                <div key={field.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-3 border-b border-border/40 last:border-0">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold sm:w-36 flex-shrink-0">{field.label}</span>
                  <span className="text-sm font-medium text-ink">{field.value}</span>
                </div>
              ))}
            </div>

            {/* Edit form */}
            {editMode ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">{t.profile.newDisplayName}</label>
                  <input
                    type="text" value={name} onChange={(e) => setName(e.target.value)} autoFocus required minLength={2} maxLength={80}
                    className="w-full h-11 rounded-xl border border-border/70 bg-background px-4 text-sm focus:outline-none focus:border-[var(--gold-soft)] transition-colors"
                  />
                </div>
                {saveMsg && <p className={`text-sm ${saveOk ? "text-green-600 dark:text-green-400" : "text-red-500"}`}>{saveMsg}</p>}
                <div className="flex gap-3">
                  <button type="submit" disabled={saving}
                    className="px-6 py-2.5 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-all hover:scale-[1.02]"
                    style={{ background: "var(--gradient-gold)" }}>
                    {saving ? t.profile.saving : t.profile.saveChanges}
                  </button>
                  <button type="button" onClick={() => { setEditMode(false); setName(user.name); setSaveMsg(""); }}
                    className="px-6 py-2.5 rounded-xl border border-border/60 text-sm font-medium text-foreground/80 hover:bg-accent transition-colors">
                    {t.profile.cancel}
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-wrap gap-3">
                <button onClick={() => { setEditMode(true); setName(user.name); }}
                  className="px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:scale-[1.02]"
                  style={{ background: "var(--gradient-gold)" }}>
                  {t.profile.editProfile}
                </button>
                {user.avatar_url && (
                  <button onClick={handleRemoveAvatar} disabled={uploading}
                    className="px-6 py-2.5 rounded-xl border border-red-200 dark:border-red-800 text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors disabled:opacity-50">
                    {t.profile.removePhoto}
                  </button>
                )}
              </div>
            )}
            {saveMsg && !editMode && saveOk && (
              <p className="mt-4 text-sm text-green-600 dark:text-green-400">{saveMsg}</p>
            )}
          </div>
        </div>

        {/* Upload instructions */}
        <p className="mt-6 text-xs text-muted-foreground text-center">
          {t.profile.uploadHint}
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
