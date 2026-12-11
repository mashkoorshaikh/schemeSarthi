export function SchemeSathiLogo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center rounded-xl bg-[#1A3A3A] p-1.5 shadow-md ring-2 ring-[#E8B94A] transition-transform hover:scale-105 ${className}`}>
      {/* High-Contrast Civic Shield Vector Emblem */}
      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Shield Outer Golden Trim */}
        <path
          d="M22 3L6 9.5V21C6 31 13 38.5 22 41C31 38.5 38 31 38 21V9.5L22 3Z"
          fill="#0F294A"
          stroke="#E8B94A"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Inner Welfare Arc / Sunburst */}
        <path
          d="M12 18C14.5 14 18 12.5 22 12.5C26 12.5 29.5 14 32 18"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Authentic Kannada Character 'ಸ' (Scheme / Samaja) in Bold High-Contrast Crisp White */}
        <text
          x="22"
          y="29"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="'Noto Sans Kannada', Inter, system-ui, sans-serif"
          fontWeight="900"
          fontSize="20"
          fill="#FFFFFF"
          className="select-none"
        >
          ಸ
        </text>

        {/* Top Emerald Verification Beacon & Golden Crown Dot */}
        <circle cx="22" cy="7.5" r="2.2" fill="#22C55E" stroke="#FFFFFF" strokeWidth="0.8" />
      </svg>
    </div>
  );
}
