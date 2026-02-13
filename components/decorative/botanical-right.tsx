export function BotanicalRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Main branch - mirrored */}
      <path
        d="M20 400 C40 350, 60 300, 80 250 C100 200, 120 150, 100 100 C90 70, 70 50, 60 20"
        stroke="#7C9A82"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Leaves on right side */}
      <path
        d="M80 250 C100 230, 140 235, 150 260 C135 250, 110 245, 80 250"
        fill="#A8C4AE"
        opacity="0.7"
      />
      <path
        d="M90 210 C115 195, 155 205, 160 230 C145 215, 120 208, 90 210"
        fill="#7C9A82"
        opacity="0.6"
      />
      <path
        d="M95 170 C120 155, 160 160, 170 185 C150 172, 125 165, 95 170"
        fill="#A8C4AE"
        opacity="0.5"
      />
      <path
        d="M100 130 C125 118, 165 125, 175 148 C155 135, 128 128, 100 130"
        fill="#7C9A82"
        opacity="0.6"
      />
      <path
        d="M90 90 C115 75, 150 80, 158 105 C142 92, 118 85, 90 90"
        fill="#A8C4AE"
        opacity="0.5"
      />
      {/* Leaves on left side */}
      <path
        d="M70 280 C45 265, 20 275, 15 300 C30 285, 50 278, 70 280"
        fill="#7C9A82"
        opacity="0.5"
      />
      <path
        d="M85 230 C60 215, 30 222, 25 248 C42 233, 62 225, 85 230"
        fill="#A8C4AE"
        opacity="0.6"
      />
      <path
        d="M92 188 C70 175, 40 180, 32 205 C50 190, 70 183, 92 188"
        fill="#7C9A82"
        opacity="0.5"
      />
      <path
        d="M92 148 C68 135, 42 140, 35 165 C52 150, 72 143, 92 148"
        fill="#A8C4AE"
        opacity="0.6"
      />
      {/* Small berries */}
      <circle cx="155" cy="232" r="4" fill="#D4A0A7" opacity="0.6" />
      <circle cx="168" cy="188" r="3" fill="#D4A0A7" opacity="0.5" />
      <circle cx="22" cy="250" r="4" fill="#D4A0A7" opacity="0.5" />
      <circle cx="30" cy="208" r="3" fill="#D4A0A7" opacity="0.6" />
      {/* Tiny accent dots */}
      <circle cx="145" cy="260" r="2" fill="#F2C14E" opacity="0.5" />
      <circle cx="32" cy="300" r="2" fill="#F2C14E" opacity="0.5" />
    </svg>
  );
}
