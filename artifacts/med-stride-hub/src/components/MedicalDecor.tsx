export function ECGLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 40" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M0 20 L100 20 L120 20 L130 8 L140 32 L150 4 L160 28 L170 20 L260 20 L275 12 L285 28 L295 20 L400 20" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeartIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M12 21s-7-4.35-9.5-9.05C.8 8.5 2.5 4.5 6.5 4.5c2 0 3.5 1.2 5.5 3.5 2-2.3 3.5-3.5 5.5-3.5 4 0 5.7 4 4 7.45C19 16.65 12 21 12 21z" />
    </svg>
  );
}

export function LungIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M12 3v9" />
      <path d="M8 12c-2 0-4 1-4 4v3a3 3 0 003 3c2 0 3-1.5 3-4v-2a4 4 0 00-2-4z" />
      <path d="M16 12c2 0 4 1 4 4v3a3 3 0 01-3 3c-2 0-3-1.5-3-4v-2a4 4 0 012-4z" />
    </svg>
  );
}

export function CrossIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7v10M7 12h10" />
    </svg>
  );
}
