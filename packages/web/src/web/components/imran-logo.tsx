interface ImranLogoProps {
  size?: number;
  className?: string;
  variant?: "icon" | "full" | "stacked";
}

export function ImranLogo({ size = 40, className = "", variant = "full" }: ImranLogoProps) {
  if (variant === "icon") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Imran Series Logo"
      >
        <defs>
          <radialGradient id="shieldGrad-ic" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </radialGradient>
          <filter id="glow-ic" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M20 3L5 8.5V20C5 28.5 11.5 35.5 20 38C28.5 35.5 35 28.5 35 20V8.5L20 3Z"
          fill="url(#shieldGrad-ic)"
          filter="url(#glow-ic)"
        />
        <path
          d="M20 3L5 8.5V20C5 28.5 11.5 35.5 20 38C28.5 35.5 35 28.5 35 20V8.5L20 3Z"
          fill="none"
          stroke="#4ade80"
          strokeWidth="0.5"
          opacity="0.6"
        />
        <circle cx="20" cy="20" r="7" fill="none" stroke="#052e16" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="2.5" fill="#052e16" />
        <line x1="20" y1="11" x2="20" y2="14" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="26" x2="20" y2="29" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="11" y1="20" x2="14" y2="20" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="26" y1="20" x2="29" y2="20" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="7.5" r="1.5" fill="#f59e0b" />
      </svg>
    );
  }

  if (variant === "stacked") {
    return (
      <svg
        width={size * 2.5}
        height={size * 3}
        viewBox="0 0 100 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Imran Series Logo"
      >
        <defs>
          <radialGradient id="shieldGrad-st" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </radialGradient>
          <filter id="glow-st" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M50 5L10 18V45C10 68 28 85 50 92C72 85 90 68 90 45V18L50 5Z"
          fill="url(#shieldGrad-st)"
          filter="url(#glow-st)"
        />
        <path
          d="M50 5L10 18V45C10 68 28 85 50 92C72 85 90 68 90 45V18L50 5Z"
          fill="none"
          stroke="#4ade80"
          strokeWidth="1"
          opacity="0.5"
        />
        <circle cx="50" cy="47" r="16" fill="none" stroke="#052e16" strokeWidth="3" />
        <circle cx="50" cy="47" r="5" fill="#052e16" />
        <line x1="50" y1="28" x2="50" y2="35" stroke="#052e16" strokeWidth="3" strokeLinecap="round" />
        <line x1="50" y1="59" x2="50" y2="66" stroke="#052e16" strokeWidth="3" strokeLinecap="round" />
        <line x1="28" y1="47" x2="35" y2="47" stroke="#052e16" strokeWidth="3" strokeLinecap="round" />
        <line x1="65" y1="47" x2="72" y2="47" stroke="#052e16" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50" cy="14" r="3" fill="#f59e0b" />
        <text x="50" y="108" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="11" fontWeight="700" fill="white" letterSpacing="2">
          IMRAN SERIES
        </text>
      </svg>
    );
  }

  // variant === "full" — horizontal: shield icon + styled text side by side
  return (
    <div
      className={`inline-flex items-center gap-2.5 ${className}`}
      role="img"
      aria-label="Imran Series"
      style={{ userSelect: "none" }}
    >
      {/* Shield SVG Icon */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <radialGradient id="shieldGrad-fl" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#15803d" />
          </radialGradient>
          <filter id="glow-fl" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M20 3L5 8.5V20C5 28.5 11.5 35.5 20 38C28.5 35.5 35 28.5 35 20V8.5L20 3Z"
          fill="url(#shieldGrad-fl)"
          filter="url(#glow-fl)"
        />
        <path
          d="M20 3L5 8.5V20C5 28.5 11.5 35.5 20 38C28.5 35.5 35 28.5 35 20V8.5L20 3Z"
          fill="none"
          stroke="#4ade80"
          strokeWidth="0.5"
          opacity="0.6"
        />
        <circle cx="20" cy="20.5" r="7" fill="none" stroke="#052e16" strokeWidth="1.5" />
        <circle cx="20" cy="20.5" r="2.5" fill="#052e16" />
        <line x1="20" y1="11.5" x2="20" y2="14.5" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="26.5" x2="20" y2="29.5" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="11" y1="20.5" x2="14" y2="20.5" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="26" y1="20.5" x2="29" y2="20.5" stroke="#052e16" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="7.5" r="1.5" fill="#f59e0b" />
      </svg>

      {/* Text Stack */}
      <div style={{ lineHeight: 1 }}>
        <div
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            fontSize: size * 0.38,
            color: "#ffffff",
            letterSpacing: "0.08em",
            lineHeight: 1.15,
            textShadow: "0 0 20px rgba(34,197,94,0.3)",
          }}
        >
          IMRAN SERIES
        </div>
        <div
          style={{
            fontFamily: "'Noto Nastaliq Urdu', 'Jameel Noori Nastaleeq', serif",
            fontWeight: 400,
            fontSize: size * 0.27,
            color: "#22c55e",
            letterSpacing: "0.02em",
            lineHeight: 1.4,
            direction: "rtl",
            unicodeBidi: "bidi-override",
          }}
          dir="rtl"
        >
          عمران سیریز
        </div>
      </div>
    </div>
  );
}
