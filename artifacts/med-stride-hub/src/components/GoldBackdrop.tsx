export function GoldBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Ambient soft blobs */}
      <div
        className="absolute -top-60 -start-40 w-[55rem] h-[55rem] rounded-full opacity-[0.12] dark:opacity-[0.07] blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.86 0.09 85), transparent 65%)" }}
      />
      <div
        className="absolute top-[30%] -end-32 w-[40rem] h-[40rem] rounded-full opacity-[0.08] dark:opacity-[0.05] blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.82 0.11 80), transparent 65%)" }}
      />
      <div
        className="absolute bottom-0 start-[20%] w-[45rem] h-[30rem] rounded-full opacity-[0.06] dark:opacity-[0.04] blur-3xl"
        style={{ background: "radial-gradient(circle, oklch(0.88 0.07 85), transparent 65%)" }}
      />

      {/* Fine animated line grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.055] dark:opacity-[0.09]"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="gl1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="oklch(0.82 0.11 80)" stopOpacity="0" />
            <stop offset="40%" stopColor="oklch(0.82 0.11 80)" stopOpacity="0.9" />
            <stop offset="60%" stopColor="oklch(0.78 0.13 75)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.82 0.11 80)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gl2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.82 0.11 80)" stopOpacity="0" />
            <stop offset="50%" stopColor="oklch(0.82 0.11 80)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="oklch(0.82 0.11 80)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal sweeping lines */}
        <g stroke="url(#gl1)" strokeWidth="0.6">
          <path d="M-100 180 Q500 140 1000 220 T1800 170" className="gb-h1" />
          <path d="M-100 380 Q400 330 900 420 T1800 360" className="gb-h2" />
          <path d="M-100 580 Q600 530 1100 620 T1800 560" className="gb-h3" />
          <path d="M-100 780 Q500 730 1000 820 T1800 760" className="gb-h4" />
          <path d="M-100 280 Q550 240 1050 320 T1800 270" className="gb-h5" />
          <path d="M-100 680 Q450 630 950 720 T1800 660" className="gb-h6" />
        </g>

        {/* Vertical accent lines */}
        <g stroke="url(#gl2)" strokeWidth="0.5">
          <path d="M280 -50 Q310 300 280 650 Q250 900 280 1050" className="gb-v1" />
          <path d="M640 -50 Q670 350 640 700 Q610 900 640 1050" className="gb-v2" />
          <path d="M1000 -50 Q1030 280 1000 620 Q970 880 1000 1050" className="gb-v3" />
          <path d="M1360 -50 Q1390 320 1360 680 Q1330 900 1360 1050" className="gb-v4" />
        </g>

        {/* ECG decorative line */}
        <path
          d="M0 500 L200 500 L230 500 L245 460 L258 540 L270 440 L283 560 L296 500 L500 500 L520 500 L535 470 L548 530 L560 455 L573 545 L586 500 L800 500 L820 500 L835 465 L848 535 L860 450 L873 550 L886 500 L1100 500 L1600 500"
          stroke="url(#gl1)"
          strokeWidth="0.7"
          fill="none"
          className="gb-ecg"
        />

        {/* Subtle dot grid */}
        <g fill="oklch(0.82 0.11 80)">
          {[160, 320, 480, 640, 800, 960, 1120, 1280, 1440].map((x) =>
            [150, 350, 550, 750, 850].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.2" className="gb-dot" style={{ animationDelay: `${((x * y) % 7).toFixed(1)}s` }} />
            ))
          )}
        </g>

        {/* Medical cross marks at corners */}
        <g stroke="oklch(0.82 0.11 80)" strokeWidth="0.6" opacity="0.5">
          <path d="M60 60h8M64 56v8" />
          <path d="M1540 60h8M1544 56v8" />
          <path d="M60 940h8M64 936v8" />
          <path d="M1540 940h8M1544 936v8" />
          <path d="M800 30h8M804 26v8" />
        </g>
      </svg>

      <style>{`
        .gb-h1,.gb-h2,.gb-h3,.gb-h4,.gb-h5,.gb-h6 {
          stroke-dasharray: 8 20;
          animation: gb-flow 55s linear infinite;
        }
        .gb-h2,.gb-h5 { animation-duration: 70s; animation-direction: reverse; }
        .gb-h3 { animation-duration: 62s; }
        .gb-h4,.gb-h6 { animation-duration: 80s; animation-direction: reverse; }
        @keyframes gb-flow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -300; } }

        .gb-v1,.gb-v2,.gb-v3,.gb-v4 {
          stroke-dasharray: 6 24;
          animation: gb-vflow 90s linear infinite;
        }
        .gb-v2 { animation-duration: 110s; animation-direction: reverse; }
        .gb-v3 { animation-duration: 100s; }
        .gb-v4 { animation-duration: 120s; animation-direction: reverse; }
        @keyframes gb-vflow { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -400; } }

        .gb-ecg {
          stroke-dasharray: 10 30;
          animation: gb-ecg-anim 18s linear infinite;
          opacity: 0.6;
        }
        @keyframes gb-ecg-anim { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -400; } }

        .gb-dot {
          animation: gb-twinkle 7s ease-in-out infinite;
          opacity: 0.3;
        }
        @keyframes gb-twinkle { 0%,100%{opacity:.15} 50%{opacity:.7} }

        @media (prefers-reduced-motion: reduce) {
          .gb-h1,.gb-h2,.gb-h3,.gb-h4,.gb-h5,.gb-h6,
          .gb-v1,.gb-v2,.gb-v3,.gb-v4,.gb-ecg,.gb-dot {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
