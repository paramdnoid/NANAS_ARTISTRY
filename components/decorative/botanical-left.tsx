export function BotanicalLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main branch */}
      <path
        d="M180 400 C160 350, 140 300, 120 250 C100 200, 80 150, 100 100 C110 70, 130 50, 140 20"
        stroke="#7C9A82"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Leaves on left side */}
      <path
        d="M120 250 C100 230, 60 235, 50 260 C65 250, 90 245, 120 250"
        fill="#A8C4AE"
        opacity="0.7"
      />
      <path
        d="M110 210 C85 195, 45 205, 40 230 C55 215, 80 208, 110 210"
        fill="#7C9A82"
        opacity="0.6"
      />
      <path
        d="M105 170 C80 155, 40 160, 30 185 C50 172, 75 165, 105 170"
        fill="#A8C4AE"
        opacity="0.5"
      />
      <path
        d="M100 130 C75 118, 35 125, 25 148 C45 135, 72 128, 100 130"
        fill="#7C9A82"
        opacity="0.6"
      />
      <path
        d="M110 90 C85 75, 50 80, 42 105 C58 92, 82 85, 110 90"
        fill="#A8C4AE"
        opacity="0.5"
      />
      {/* Leaves on right side */}
      <path
        d="M130 280 C155 265, 180 275, 185 300 C170 285, 150 278, 130 280"
        fill="#7C9A82"
        opacity="0.5"
      />
      <path
        d="M115 230 C140 215, 170 222, 175 248 C158 233, 138 225, 115 230"
        fill="#A8C4AE"
        opacity="0.6"
      />
      <path
        d="M108 188 C130 175, 160 180, 168 205 C150 190, 130 183, 108 188"
        fill="#7C9A82"
        opacity="0.5"
      />
      <path
        d="M108 148 C132 135, 158 140, 165 165 C148 150, 128 143, 108 148"
        fill="#A8C4AE"
        opacity="0.6"
      />
      {/* Small berries */}
      <circle cx="45" cy="232" r="4" fill="#D4A0A7" opacity="0.6" />
      <circle cx="32" cy="188" r="3" fill="#D4A0A7" opacity="0.5" />
      <circle cx="178" cy="250" r="4" fill="#D4A0A7" opacity="0.5" />
      <circle cx="170" cy="208" r="3" fill="#D4A0A7" opacity="0.6" />
      {/* Tiny accent dots */}
      <circle cx="55" cy="260" r="2" fill="#F2C14E" opacity="0.5" />
      <circle cx="168" cy="300" r="2" fill="#F2C14E" opacity="0.5" />
    </svg>
  );
}
