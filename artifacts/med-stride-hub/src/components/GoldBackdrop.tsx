export function GoldBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] dark:opacity-[0.12]"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--gold-soft)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--gold)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--gold-soft)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#goldStroke)" strokeWidth="1">
          <path d="M-100 200 Q 400 120 900 260 T 1800 220" className="gb-line gb-l1" />
          <path d="M-100 480 Q 500 380 1000 520 T 1800 460" className="gb-line gb-l2" />
          <path d="M-100 760 Q 450 660 950 800 T 1800 720" className="gb-line gb-l3" />
        </g>
        <g fill="var(--gold)" opacity="0.5">
          <circle cx="220" cy="200" r="1.6" className="gb-dot gb-d1" />
          <circle cx="980" cy="260" r="1.6" className="gb-dot gb-d2" />
          <circle cx="640" cy="500" r="1.4" className="gb-dot gb-d3" />
          <circle cx="1280" cy="540" r="1.6" className="gb-dot gb-d4" />
          <circle cx="380" cy="780" r="1.4" className="gb-dot gb-d5" />
          <circle cx="1100" cy="800" r="1.6" className="gb-dot gb-d6" />
        </g>
      </svg>

      <style>{`
        .gb-line { stroke-dasharray: 6 14; }
        @keyframes gb-drift { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -200; } }
        .gb-l1 { animation: gb-drift 38s linear infinite; }
        .gb-l2 { animation: gb-drift 52s linear infinite reverse; }
        .gb-l3 { animation: gb-drift 46s linear infinite; }
        @keyframes gb-twinkle { 0%,100%{opacity:.2} 50%{opacity:.85} }
        .gb-dot { animation: gb-twinkle 6s ease-in-out infinite; }
        .gb-d2 { animation-delay: 1.2s; }
        .gb-d3 { animation-delay: 2.4s; }
        .gb-d4 { animation-delay: 3.1s; }
        .gb-d5 { animation-delay: 4.0s; }
        .gb-d6 { animation-delay: 4.8s; }
        @media (prefers-reduced-motion: reduce) {
          .gb-line, .gb-dot { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
