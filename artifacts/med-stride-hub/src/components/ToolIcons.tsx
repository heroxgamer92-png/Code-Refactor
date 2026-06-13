/* Premium SVG icon library — gold-themed line icons for Easy A⁺ tools */

type IconProps = { className?: string; style?: React.CSSProperties };

function Svg({ children, className = "w-6 h-6", style }: { children: React.ReactNode } & IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>
      {children}
    </svg>
  );
}

/* Open book with flowing arrow → AI Study Flow */
export function StudyFlowIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      <path d="M15 10l2.5 2.5L15 15" />
      <path d="M17.5 12.5H12" />
    </Svg>
  );
}

/* Calendar with check → Smart Planner */
export function PlannerIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M8 2v4M16 2v4M3 10h18" />
      <path d="M9 16l2 2 4-4" />
    </Svg>
  );
}

/* Two people → Study Twin */
export function StudyTwinIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </Svg>
  );
}

/* Hourglass → Exam Panic Mode */
export function ExamPanicIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M5 2h14" />
      <path d="M5 22h14" />
      <path d="M17 2l-5 8-5-8h10z" />
      <path d="M7 22l5-8 5 8H7z" />
      <path d="M12 10v4" />
    </Svg>
  );
}

/* Brain outline → AI Chat Assistant */
export function AIAssistantIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
    </Svg>
  );
}

/* Stacked cards → Flashcards */
export function FlashcardIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <rect x="2" y="6" width="20" height="14" rx="2" />
      <path d="M6 6V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" />
      <path d="M9 13h6M9 17h4" />
    </Svg>
  );
}

/* Bullseye → Focus Mode */
export function FocusIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </Svg>
  );
}

/* Chat bubble → Forum */
export function ForumIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8 10h8M8 14h5" />
    </Svg>
  );
}

/* Dashboard hex → Dashboard */
export function DashboardIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </Svg>
  );
}

/* User profile */
export function ProfileIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </Svg>
  );
}

/* Sparkle star → Premium */
export function PremiumIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </Svg>
  );
}

/* Camera → Upload avatar */
export function CameraIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </Svg>
  );
}

/* Crown → Owner */
export function CrownIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M2 20h20M4 20L2 8l5 5 5-8 5 8 5-5-2 12H4z" />
    </Svg>
  );
}
