"use client";

import { motion } from "framer-motion";

interface HeroBackgroundProps {
  bgFrom: string;
  bgTo: string;
}

/**
 * Ambient background behind the hero card.
 * Swap colors to change the whole mood of the scene.
 */
export default function HeroBackground({ bgFrom, bgTo }: HeroBackgroundProps) {
  return (
    <div
      className="absolute inset-0 -z-10"
      style={{ background: `linear-gradient(160deg, ${bgFrom} 0%, ${bgTo} 100%)` }}
    >
      {/* Soft radial blobs */}
      <motion.div
        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-30"
        style={{ background: bgTo, filter: "blur(80px)" }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.4, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-20"
        style={{ background: bgFrom, filter: "blur(80px)" }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}
