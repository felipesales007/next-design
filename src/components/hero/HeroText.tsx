"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

interface HeroTextProps {
  headline: string;
  headlineAccent?: string;
  subheadline: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
}

const stagger = {
  container: {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
  },
  item: {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  },
};

export default function HeroText({
  headline,
  headlineAccent,
  subheadline,
  primaryCTA,
  secondaryCTA,
}: HeroTextProps) {
  return (
    <motion.div
      variants={stagger.container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Headline */}
      <motion.h1
        variants={stagger.item}
        className="font-display text-white leading-tight"
        style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
      >
        {headline}
        {headlineAccent && (
          <>
            <br />
            <span className="text-white/60">{headlineAccent}</span>
          </>
        )}
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        variants={stagger.item}
        className="text-white/70 text-sm leading-relaxed max-w-xs"
      >
        {subheadline}
      </motion.p>

      {/* CTAs */}
      {(primaryCTA || secondaryCTA) && (
        <motion.div variants={stagger.item} className="flex items-center gap-3 flex-wrap">
          {primaryCTA && (
            <Button href={primaryCTA.href} variant="primary" showArrow>
              {primaryCTA.label}
            </Button>
          )}
          {secondaryCTA && (
            <Button href={secondaryCTA.href} variant="secondary">
              {secondaryCTA.label}
            </Button>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
