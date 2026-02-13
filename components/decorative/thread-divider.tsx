export function ThreadDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full flex items-center justify-center py-8 ${className}`}>
      <svg
        viewBox="0 0 800 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-2xl h-10"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Stitch line */}
        <path
          d="M0 20 L800 20"
          stroke="#D4A0A7"
          strokeWidth="2"
          strokeDasharray="12 8"
          strokeLinecap="round"
          opacity="0.6"
        />
        {/* Center decorative element - small leaf */}
        <g transform="translate(380, 10)">
          <path
            d="M20 0 C25 8, 35 12, 40 20 C30 16, 22 10, 20 0"
            fill="#7C9A82"
            opacity="0.5"
          />
          <path
            d="M20 0 C15 8, 5 12, 0 20 C10 16, 18 10, 20 0"
            fill="#A8C4AE"
            opacity="0.5"
          />
        </g>
        {/* Small stitch marks */}
        <line x1="100" y1="15" x2="105" y2="25" stroke="#C8553D" strokeWidth="1.5" opacity="0.4" />
        <line x1="200" y1="15" x2="205" y2="25" stroke="#C8553D" strokeWidth="1.5" opacity="0.4" />
        <line x1="300" y1="15" x2="305" y2="25" stroke="#C8553D" strokeWidth="1.5" opacity="0.4" />
        <line x1="500" y1="15" x2="505" y2="25" stroke="#C8553D" strokeWidth="1.5" opacity="0.4" />
        <line x1="600" y1="15" x2="605" y2="25" stroke="#C8553D" strokeWidth="1.5" opacity="0.4" />
        <line x1="700" y1="15" x2="705" y2="25" stroke="#C8553D" strokeWidth="1.5" opacity="0.4" />
      </svg>
    </div>
  );
}
