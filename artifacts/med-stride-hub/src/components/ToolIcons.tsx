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

/* Bar chart with rising trend → Study Profile / analytics */
export function ChartIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M3 3v18h18" />
      <rect x="7" y="12" width="3" height="6" rx="0.5" />
      <rect x="12.5" y="8" width="3" height="10" rx="0.5" />
      <rect x="18" y="5" width="3" height="13" rx="0.5" />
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

/* Student above a mirror line with a digital reflection → Study Twin */
export function StudyTwinIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <circle cx="12" cy="6" r="2.6" />
      <path d="M8 12.5a4 4 0 0 1 8 0" />
      <path d="M3.5 13.5h17" strokeDasharray="2.2 2.2" />
      <path d="M8 14.5a4 4 0 0 0 8 0" opacity="0.45" />
      <circle cx="12" cy="21" r="2.6" opacity="0.45" />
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

/* Minimal crown → Premium */
export function PremiumIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M5 18.5h14" />
      <path d="M5 18.5 3.6 8.7a.5.5 0 0 1 .8-.46L8 11.5l3.2-6.1a.9.9 0 0 1 1.6 0L16 11.5l3.6-3.26a.5.5 0 0 1 .8.46L19 18.5" />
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

/* Robot head → AI assistant avatar */
export function BotIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <rect x="4" y="8" width="16" height="11" rx="2.5" />
      <path d="M12 8V5" />
      <circle cx="12" cy="4" r="1" />
      <path d="M2 13.5v2M22 13.5v2" />
      <circle cx="9" cy="13" r="1" />
      <circle cx="15" cy="13" r="1" />
      <path d="M9.5 16.5h5" />
    </Svg>
  );
}

/* Document with check → MCQ / quiz */
export function QuizIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 13.5l1.5 1.5L13 12" />
      <path d="M16 17H8" />
    </Svg>
  );
}

/* Check in circle → True/False */
export function TrueFalseIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </Svg>
  );
}

/* Hospital cross → Clinical case */
export function ClinicalIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M12 8v6M9 11h6" />
      <path d="M9 3v2M15 3v2" />
    </Svg>
  );
}

/* Pen writing → Essay */
export function EssayIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
    </Svg>
  );
}

/* Lined document → Summary */
export function SummaryIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h6M8 9h2" />
    </Svg>
  );
}

/* Microscope → Explain / deep dive */
export function MicroscopeIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M6 18h8M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M10 8V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h3" />
    </Svg>
  );
}

/* Clock → Focus timer / time */
export function ClockIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </Svg>
  );
}

/* Plain calendar → schedule / due */
export function CalendarIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M8 2v4M16 2v4M3 10h18" />
    </Svg>
  );
}

/* Lightning bolt → energy / XP */
export function BoltIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z" />
    </Svg>
  );
}

/* Flame → streak */
export function FlameIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 17a2.5 2.5 0 0 0 2.5-2.5c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </Svg>
  );
}

/* Star → level / rating */
export function StarIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </Svg>
  );
}

/* Ribbon medal → achievement */
export function MedalIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M8.5 8.5 6 3h12l-2.5 5.5" />
      <circle cx="12" cy="15" r="6" />
      <path d="M12 13v4M10 15h4" />
    </Svg>
  );
}

/* Pin → pinned post */
export function PinIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M12 17v5" />
      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
    </Svg>
  );
}

/* Thumb up → upvote */
export function ThumbUpIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M7 10v11" />
      <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
    </Svg>
  );
}

/* Lightbulb → hint / tip */
export function LightbulbIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M9 18h6M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1h6c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z" />
    </Svg>
  );
}

/* Rocket → launching soon */
export function RocketIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </Svg>
  );
}

/* Sparkles → celebration / complete */
export function SparkleIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M9.94 14.5A1.6 1.6 0 0 0 8.7 13.26l-4.9-1.26a.4.4 0 0 1 0-.77l4.9-1.26A1.6 1.6 0 0 0 9.94 8.5l1.26-4.9a.4.4 0 0 1 .77 0l1.26 4.9a1.6 1.6 0 0 0 1.24 1.24l4.9 1.26a.4.4 0 0 1 0 .77l-4.9 1.26a1.6 1.6 0 0 0-1.24 1.24l-1.26 4.9a.4.4 0 0 1-.77 0z" />
      <path d="M20 3v4M22 5h-4M5 17v2M6 18H4" />
    </Svg>
  );
}

/* Graduation cap → academic */
export function GradCapIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </Svg>
  );
}

/* Stethoscope → medical assistant */
export function StethoscopeIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M4 3H3a1 1 0 0 0-1 1v5a6 6 0 0 0 12 0V4a1 1 0 0 0-1-1h-1" />
      <path d="M8 15v1a6 6 0 0 0 12 0v-4" />
      <circle cx="20" cy="10" r="2" />
    </Svg>
  );
}

/* Play triangle (filled) */
export function PlayIcon({ className = "w-6 h-6", style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/* Pause bars (filled) */
export function PauseIcon({ className = "w-6 h-6", style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style}>
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

/* X → close */
export function CloseIcon({ className, style }: IconProps) {
  return (
    <Svg className={className} style={style}>
      <path d="M18 6L6 18M6 6l12 12" />
    </Svg>
  );
}
