"use client";

import { motion } from "framer-motion";
import { Shield, Globe, ArrowUpRight } from "lucide-react";
import type { FloatingCard } from "@/types";
import GlassCard from "@/components/ui/GlassCard";
import Badge from "@/components/ui/Badge";

interface HeroFloatingCardProps {
  card: FloatingCard;
  index: number;
}

const positionClasses: Record<FloatingCard["position"], string> = {
  "bottom-left": "bottom-6 right-[42%] max-w-[200px]",
  "bottom-right": "bottom-6 right-6 max-w-[200px]",
  "top-right": "top-24 right-6 max-w-[200px]",
  "top-left": "top-24 left-6 max-w-[200px]",
};

const iconMap: Record<string, React.ReactNode> = {
  shield: <Shield className="w-8 h-8 text-blue-200" />,
  globe: (
    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
      <Globe className="w-6 h-6 text-white" />
    </div>
  ),
};

export default function HeroFloatingCard({ card, index }: HeroFloatingCardProps) {
  return (
    <motion.div
      className={`absolute z-20 ${positionClasses[card.position]}`}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.8 + index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Stat card variant */}
      {card.stat ? (
        <GlassCard className="p-5">
          <div className="flex items-start justify-between mb-1">
            <span
              className="font-display text-white/80 leading-none"
              style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
            >
              {card.stat}
            </span>
            <ArrowUpRight className="w-4 h-4 text-white/40 mt-1" />
          </div>
          {card.statLabel && (
            <p className="text-white/50 text-xs leading-snug mt-2">{card.statLabel}</p>
          )}
        </GlassCard>
      ) : (
        /* Feature card variant */
        <GlassCard className="p-4">
          <div className="flex items-start justify-between mb-2">
            {card.label && <Badge>{card.label}</Badge>}
            <ArrowUpRight className="w-4 h-4 text-white/40" />
          </div>
          {card.icon && <div className="mb-3">{iconMap[card.icon]}</div>}
          <p className="text-white font-medium text-sm leading-snug">{card.title}</p>
          {card.description && (
            <p className="text-white/55 text-xs mt-1 leading-snug">{card.description}</p>
          )}
        </GlassCard>
      )}
    </motion.div>
  );
}
