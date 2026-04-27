"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CTASection() {
  return (
    <section className="py-28 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="relative rounded-3xl overflow-hidden bg-slate-900 p-12 md:p-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* BG blobs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-blue-400/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/20 text-blue-300 text-xs font-medium mb-6 border border-blue-500/20">
              <Sparkles className="w-3 h-3" />
              Start today — no credit card required
            </div>

            <h2
              className="font-display text-white leading-tight mb-5"
              style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
            >
              Ready to redefine
              <br />
              <span className="text-blue-400">your security?</span>
            </h2>

            <p className="text-slate-400 text-base mb-10 max-w-md mx-auto leading-relaxed">
              Join 323+ enterprise teams who chose to stop reacting and start leading.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary" size="lg" showArrow>
                Request a Demo
              </Button>
              <Button
                href="/services"
                variant="ghost"
                size="lg"
                className="text-slate-300 hover:text-white"
              >
                Explore Solutions
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
