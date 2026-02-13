export function ScissorsIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Left blade */}
      <path
        d="M25 45 C20 35, 22 20, 35 18 C48 16, 52 28, 48 38 L25 45"
        fill="#2C1810"
        stroke="#2C1810"
        strokeWidth="1"
      />
      <path
        d="M48 38 L75 60"
        stroke="#2C1810"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Right blade */}
      <path
        d="M25 75 C20 85, 22 100, 35 102 C48 104, 52 92, 48 82 L25 75"
        fill="#2C1810"
        stroke="#2C1810"
        strokeWidth="1"
      />
      <path
        d="M48 82 L75 60"
        stroke="#2C1810"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Handle connection */}
      <path
        d="M75 60 L95 55 C100 53, 105 55, 105 60 C105 65, 100 67, 95 65 L75 60"
        fill="#2C1810"
      />
      {/* Pivot point */}
      <circle cx="75" cy="60" r="4" fill="#FDF6EC" stroke="#2C1810" strokeWidth="2" />
      {/* Decorative leaf on blade */}
      <path
        d="M55 48 C62 42, 72 44, 70 52 C65 48, 58 47, 55 48"
        fill="#7C9A82"
        opacity="0.6"
      />
    </svg>
  );
}
