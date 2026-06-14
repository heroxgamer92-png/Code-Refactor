import { useEffect, useState } from "react";
import { PremiumIcon, GradCapIcon } from "@/components/ToolIcons";

interface WelcomePopupProps {
  isOwner: boolean;
  isNew: boolean;
  userName: string;
  onClose: () => void;
}

export function WelcomePopup({ isOwner, isNew, userName, onClose }: WelcomePopupProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  function handleClose() {
    setVisible(false);
    setTimeout(onClose, 350);
  }

  const ownerMsg = {
    ar: "اهلا ايها الرئيس",
    sub: "Welcome back, Commander. Your platform awaits.",
    icon: <PremiumIcon className="w-8 h-8" />,
  };
  const newUserMsg = {
    ar: "نورتنا ايها الدكتور الجميل",
    sub: `Welcome to Easy A⁺, ${userName}! Your academic journey starts now.`,
    icon: <GradCapIcon className="w-8 h-8" />,
  };

  const msg = isOwner ? ownerMsg : newUserMsg;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-md" onClick={handleClose} />

      {/* Card */}
      <div
        className={`relative bg-card rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center transition-all duration-350 ${
          visible ? "scale-100 translate-y-0" : "scale-90 translate-y-8"
        }`}
        style={{ boxShadow: "0 30px 80px -20px oklch(0.6 0.13 70 / 0.4)" }}
      >
        {/* Gold top border */}
        <div className="absolute top-0 left-8 right-8 h-[3px] rounded-full" style={{ background: "var(--gradient-gold)" }} />

        {/* Close */}
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 end-4 w-8 h-8 rounded-full border border-border/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-[var(--gold-soft)] transition-colors"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>

        {/* Icon */}
        <div className="flex items-center justify-center gap-2 mb-5">
          <span
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-[var(--gold-deep)]"
            style={{ background: "linear-gradient(150deg, color-mix(in oklab,var(--gold) 12%,var(--card)), var(--beige))" }}
          >
            {msg.icon}
          </span>
        </div>

        {/* Arabic heading */}
        <p
          className="text-2xl font-bold mb-2 leading-snug"
          dir="rtl"
          lang="ar"
          style={{
            background: "var(--gradient-gold)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontFamily: "var(--font-arabic)",
          }}
        >
          {msg.ar}
        </p>

        {/* Sub */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">{msg.sub}</p>

        {/* Brand mark */}
        <div className="flex items-center justify-center gap-2">
          <span className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-xs" style={{ background: "var(--gradient-gold)" }}>
            A<sup style={{ fontSize: "0.55em" }}>+</sup>
          </span>
          <span className="text-sm font-bold text-ink">
            Easy <span style={{ background: "var(--gradient-gold)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>A⁺</span>
          </span>
        </div>

        {/* Dismiss button */}
        <button
          onClick={handleClose}
          className="mt-5 w-full h-11 rounded-xl text-white font-semibold transition-all hover:scale-[1.02] active:scale-95"
          style={{ background: "var(--gradient-gold)" }}
        >
          {isOwner ? "Enter Dashboard →" : "Start Learning →"}
        </button>
      </div>
    </div>
  );
}
