interface ImranLogoProps {
  size?: number;
  className?: string;
  variant?: "icon" | "full" | "stacked";
}

export function ImranLogo({ size = 40, className = "", variant = "full" }: ImranLogoProps) {
  const ShieldIcon = ({ s, id }: { s: number; id: string }) => (
    <svg
      width={s}
      height={s}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`sg-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <filter id={`gf-${id}`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`sf-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#22c55e" floodOpacity="0.35" />
        </filter>
      </defs>
      {/* Shield body */}
      <path
        d="M22 2L4 9V22C4 31.5 12 39 22 42C32 39 40 31.5 40 22V9L22 2Z"
        fill={`url(#sg-${id})`}
        filter={`url(#sf-${id})`}
      />
      {/* Shield highlight */}
      <path
        d="M22 2L4 9V22C4 31.5 12 39 22 42C32 39 40 31.5 40 22V9L22 2Z"
        fill="none"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1"
      />
      {/* Inner shield line */}
      <path
        d="M22 6L7 12V22C7 29.5 13.5 35.5 22 38C30.5 35.5 37 29.5 37 22V12L22 6Z"
        fill="none"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="0.8"
      />
      {/* Crosshair circle */}
      <circle cx="22" cy="22" r="8" fill="none" stroke="rgba(2,44,20,0.75)" strokeWidth="1.8" />
      <circle cx="22" cy="22" r="3" fill="rgba(2,44,20,0.85)" />
      {/* Crosshair lines */}
      <line x1="22" y1="12" x2="22" y2="15.5" stroke="rgba(2,44,20,0.8)" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="22" y1="28.5" x2="22" y2="32" stroke="rgba(2,44,20,0.8)" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="12" y1="22" x2="15.5" y2="22" stroke="rgba(2,44,20,0.8)" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="28.5" y1="22" x2="32" y2="22" stroke="rgba(2,44,20,0.8)" strokeWidth="1.8" strokeLinecap="round" />
      {/* Gold dot */}
      <circle cx="22" cy="7.5" r="2.2" fill="#f59e0b" />
      <circle cx="22" cy="7.5" r="1.1" fill="#fde68a" />
    </svg>
  );

  if (variant === "icon") {
    return (
      <div className={className} role="img" aria-label="Imran Series Logo">
        <ShieldIcon s={size} id="icon" />
      </div>
    );
  }

  if (variant === "stacked") {
    return (
      <div
        className={`inline-flex flex-col items-center gap-1 ${className}`}
        role="img"
        aria-label="Imran Series"
        style={{ userSelect: "none" }}
      >
        <ShieldIcon s={size} id="stacked" />
        <div style={{ textAlign: "center" }}>
          <div style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 800,
            fontSize: size * 0.32,
            background: "linear-gradient(135deg, #16a34a, #22c55e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "0.1em",
          }}>
            IMRAN SERIES
          </div>
          <div style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            fontSize: size * 0.22,
            color: "#b45309",
            direction: "rtl",
          }} dir="rtl">
            عمران سیریز
          </div>
        </div>
      </div>
    );
  }

  // variant === "full"
  return (
    <div
      className={`inline-flex items-center gap-2.5 ${className}`}
      role="img"
      aria-label="Imran Series"
      style={{ userSelect: "none" }}
    >
      <ShieldIcon s={size} id="full" />
      <div style={{ lineHeight: 1 }}>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontWeight: 800,
          fontSize: size * 0.38,
          background: "linear-gradient(135deg, #15803d, #22c55e, #16a34a)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          letterSpacing: "0.06em",
          lineHeight: 1.2,
        }}>
          IMRAN SERIES
        </div>
        <div style={{
          fontFamily: "'Noto Nastaliq Urdu', serif",
          fontWeight: 400,
          fontSize: size * 0.26,
          color: "#b45309",
          lineHeight: 1.5,
          direction: "rtl",
        }} dir="rtl">
          عمران سیریز
        </div>
      </div>
    </div>
  );
}
