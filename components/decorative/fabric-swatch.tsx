interface FabricSwatchProps {
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  rotate?: number;
}

export function FabricSwatch({
  color,
  size = "md",
  className = "",
  rotate = 0,
}: FabricSwatchProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return (
    <div
      className={`${sizes[size]} rounded-sm shadow-md ${className}`}
      style={{
        backgroundColor: color,
        transform: `rotate(${rotate}deg)`,
        backgroundImage: `repeating-linear-gradient(
          45deg,
          transparent,
          transparent 3px,
          rgba(255,255,255,0.08) 3px,
          rgba(255,255,255,0.08) 6px
        )`,
      }}
    />
  );
}
