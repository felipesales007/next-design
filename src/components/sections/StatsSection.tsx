"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

// Inline CountUp hook
function useCountUp(target: number, inView: boolean) {
  const count = useMotionValue(0);
  const spring = useSpring(count, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (inView) count.set(target);
  }, [inView, target, count]);

  return spring;
}

const stats = [
  { value: 42, suffix: "%", label: "Faster incident response vs. industry average" },
  { value: 323, suffix: "+", label: "Enterprise clients protected globally" },
  { value: 99.9, suffix: "%", label: "Uptime SLA across all regions" },
  { value: 2, suffix: "ms", label: "Average threat detection latency" },
];

function StatItem({ value, suffix, label, index }: { value: number; suffix: string; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  const displayValue = value % 1 !== 0 ? value.toFixed(1) : Math.round(value);

  return (
    <motion.div
      ref={ref}
      className="text-center p-8"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
    >
      <div className="flex items-baseline justify-center gap-1 mb-2">
        <motion.span
          className="font-display text-white leading-none"
          style={{ fontSize: "clamp(42px, 6vw, 72px)" }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
        >
          {displayValue}
        </motion.span>
        <span
          className="font-display text-blue-300"
          style={{ fontSize: "clamp(24px, 3vw, 40px)" }}
        >
          {suffix}
        </span>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed max-w-[180px] mx-auto">{label}</p>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-24 px-6 md:px-10 bg-slate-900 relative overflow-hidden">
      {/* Accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2
            className="font-display text-white leading-tight"
            style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
          >
            Numbers that speak
            <span className="text-blue-400"> for themselves</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/5">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
