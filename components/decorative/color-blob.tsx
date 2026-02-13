"use client";

import { motion } from "framer-motion";

interface ColorBlobProps {
  color: string;
  size?: string;
  className?: string;
  delay?: number;
  duration?: number;
}

export function ColorBlob({
  color,
  size = "w-64 h-64",
  className = "",
  delay = 0,
  duration = 8,
}: ColorBlobProps) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-30 animate-blob ${size} ${className}`}
      style={{ background: color }}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 0.3 }}
      transition={{
        duration: 1.5,
        delay,
        ease: "easeOut",
      }}
    >
      <motion.div
        className="w-full h-full rounded-full"
        animate={{
          scale: [1, 1.1, 0.95, 1.05, 1],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}
