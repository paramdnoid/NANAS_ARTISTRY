"use client";

import { motion } from "framer-motion";

interface PaintSplashProps {
  color?: string;
  className?: string;
  variant?: 1 | 2 | 3;
  delay?: number;
}

export function PaintSplash({
  color = "#7C3AED",
  className = "",
  variant = 1,
  delay = 0,
}: PaintSplashProps) {
  const splashes = {
    1: (
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path
          fill={color}
          d="M44.7,-76.4C58.8,-69.2,71.8,-58.9,79.6,-45.5C87.4,-32.1,90,-15.6,88.5,-0.3C87.1,15,81.5,29.4,73.2,42.2C64.9,55,53.8,66.2,40.5,74.3C27.2,82.5,11.7,87.5,-3.1,86.8C-18,86.1,-36,79.7,-49.4,70C-62.8,60.3,-71.6,47.3,-77.4,33C-83.1,18.7,-85.8,3.1,-83.5,-11.5C-81.2,-26.1,-73.9,-39.7,-63.4,-50.8C-52.9,-61.9,-39.3,-70.5,-25.3,-77.4C-11.3,-84.3,3.1,-89.6,17.5,-87.2C31.9,-84.8,30.6,-83.7,44.7,-76.4Z"
          transform="translate(100 100)"
        />
      </svg>
    ),
    2: (
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path
          fill={color}
          d="M39.5,-65.3C52.9,-60.4,66.8,-53.1,75.1,-41.7C83.4,-30.3,86.1,-15.1,84.4,-0.9C82.8,13.3,76.8,26.6,68.6,38.3C60.4,50,50,60.1,37.6,66.7C25.2,73.3,10.8,76.4,-2.8,75.5C-16.4,74.6,-29.2,69.7,-41.5,63C-53.9,56.3,-65.8,47.8,-73.2,36C-80.6,24.2,-83.5,9.1,-81.9,-5.4C-80.3,-19.9,-74.2,-33.8,-64.8,-44.7C-55.4,-55.6,-42.7,-63.5,-29.7,-68.7C-16.7,-73.9,-3.4,-76.4,9.5,-75.4C22.4,-74.4,26.1,-70.1,39.5,-65.3Z"
          transform="translate(100 100)"
        />
      </svg>
    ),
    3: (
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path
          fill={color}
          d="M47.7,-79.1C62,-72.1,74.1,-59.8,81.5,-45.3C88.9,-30.8,91.6,-14.2,89.2,1.1C86.8,16.4,79.3,30.4,70.1,43.3C60.9,56.2,50,68,36.6,75.2C23.2,82.4,7.3,85,-8.3,82.9C-23.9,80.8,-39.2,74,-51.4,64.1C-63.6,54.2,-72.7,41.2,-78.3,26.8C-83.9,12.4,-86,-3.4,-82.7,-18C-79.4,-32.6,-70.7,-46,-58.8,-54.4C-46.9,-62.8,-31.8,-66.2,-17.5,-73.5C-3.2,-80.8,10.3,-92,24.1,-91.5C37.9,-91,33.4,-86.1,47.7,-79.1Z"
          transform="translate(100 100)"
        />
      </svg>
    ),
  };

  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      initial={{ scale: 0, opacity: 0, rotate: -20 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{
        duration: 0.8,
        delay,
        type: "spring",
        stiffness: 80,
      }}
    >
      {splashes[variant]}
    </motion.div>
  );
}
