interface GrowthryxLogoProps {
  dark?: boolean;
  compact?: boolean;
}

export function GrowthryxLogo({ dark = false, compact = false }: GrowthryxLogoProps) {
  return (
    <span className={`gx-logo ${dark ? 'gx-logo-dark' : ''}`}>
      <svg
        width={compact ? 28 : 32}
        height={compact ? 28 : 32}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="36"
          height="36"
          rx="10"
          fill={dark ? '#ffffff' : '#071326'}
        />
        <path
          d="M9.5 24.5L15.5 13L20.5 19.5L23.5 14L26.5 24.5"
          stroke={dark ? '#1d4ed8' : '#60a5fa'}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="23.5" cy="11.5" r="2.2" fill={dark ? '#071326' : '#ffffff'} />
      </svg>
      <span className="gx-logo-text">
        growth<span>ryx</span>
      </span>
    </span>
  );
}
