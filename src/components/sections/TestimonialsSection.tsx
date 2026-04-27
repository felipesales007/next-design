"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";
import GlassCard from "@/components/ui/GlassCard";

const testimonials = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "CISO",
    company: "NovaTech Industries",
    initials: "SC",
    color: "from-blue-400 to-blue-600",
    quote:
      "BIRD's AI agent transformed our security posture in 90 days. We went from reactive firefighting to proactive threat hunting. The integration was seamless, the results were remarkable.",
  },
  {
    id: "2",
    name: "Marcus Williams",
    role: "VP Engineering",
    company: "Meridian Financial",
    initials: "MW",
    color: "from-purple-400 to-purple-600",
    quote:
      "We evaluated 12 security platforms. BIRD was the only one that felt like it was built by people who truly understand enterprise complexity. The threat intelligence feed alone paid for itself.",
  },
  {
    id: "3",
    name: "Aiko Tanaka",
    role: "Head of IT Security",
    company: "GlobalRetail Group",
    initials: "AT",
    color: "from-teal-400 to-teal-600",
    quote:
      "The 42% improvement in response time is real. We've measured it. BIRD doesn't overpromise — it just works, quietly, in the background, while our team focuses on strategic initiatives.",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActive((i) => (i + 1) % testimonials.length);

  const t = testimonials[active];

  return (
    <section className="py-28 px-6 md:px-10 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionTag className="mb-4 mx-auto">Client Stories</SectionTag>
          <h2
            className="font-display text-slate-800 leading-tight"
            style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
          >
            Trusted by security teams
            <br />
            <span className="text-blue-600">worldwide</span>
          </h2>
        </motion.div>

        <GlassCard className="p-10 md:p-14 relative" strong>
          <Quote className="w-10 h-10 text-blue-200 mb-6" />

          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-slate-700 text-lg md:text-xl leading-relaxed mb-8 font-light">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-semibold text-sm`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-slate-800">{t.name}</p>
                  <p className="text-slate-500 text-sm">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-slate-200 hover:border-blue-300 flex items-center justify-center text-slate-500 hover:text-blue-600 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === active ? "w-6 bg-blue-600" : "w-1.5 bg-slate-300"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-slate-200 hover:border-blue-300 flex items-center justify-center text-slate-500 hover:text-blue-600 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
