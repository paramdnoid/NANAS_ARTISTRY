"use client";

interface WaveDividerProps {
  position?: "top" | "bottom";
  color?: string;
  className?: string;
  variant?: "smooth" | "jagged" | "organic";
}

export function WaveDivider({
  position = "bottom",
  color = "#FDF6EC",
  className = "",
  variant = "smooth",
}: WaveDividerProps) {
  const paths = {
    smooth:
      "M0,64 C320,120 640,0 960,64 C1280,128 1440,32 1440,32 L1440,0 L0,0 Z",
    jagged:
      "M0,64 L120,40 L240,80 L360,32 L480,72 L600,24 L720,64 L840,48 L960,80 L1080,32 L1200,56 L1320,40 L1440,64 L1440,0 L0,0 Z",
    organic:
      "M0,64 C180,100 280,20 480,60 C680,100 780,30 960,50 C1140,70 1280,20 1440,64 L1440,0 L0,0 Z",
  };

  return (
    <div
      className={`absolute ${position === "top" ? "-top-px" : "-bottom-px"} left-0 w-full overflow-hidden leading-0 ${position === "bottom" ? "rotate-180" : ""} ${className}`}
    >
      <svg
        className="relative block w-full h-15 md:h-20"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={paths[variant]} fill={color} />
      </svg>
    </div>
  );
}
