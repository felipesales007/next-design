"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Eye, Lock, Globe, Brain } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionTag from "@/components/ui/SectionTag";

const features = [
  {
    icon: Brain,
    title: "Integrated AI Agent",
    description:
      "Personalized client experiences powered by adaptive machine learning models that evolve with your threat landscape.",
    badge: "New",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: Shield,
    title: "Total Protection",
    description:
      "AI ensures complete security coverage across all vectors — endpoints, cloud, network, and identity.",
    badge: "Core",
    color: "from-slate-400 to-slate-600",
  },
  {
    icon: Eye,
    title: "Threat Intelligence",
    description:
      "Real-time global threat feeds combined with behavioral analytics to detect zero-days before they strike.",
    color: "from-blue-300 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Lightning Response",
    description:
      "Automated incident response that acts in milliseconds — containing threats before your team is even notified.",
    color: "from-amber-400 to-orange-500",
  },
  {
    icon: Lock,
    title: "Zero Trust Architecture",
    description:
      "Never trust, always verify. Every access request authenticated and authorized regardless of network location.",
    color: "from-purple-400 to-purple-600",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description:
      "Distributed nodes across 6 continents ensure sub-10ms response times and full compliance in every region.",
    color: "from-teal-400 to-emerald-500",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function FeaturesSection() {
  return (
    <section className="py-28 px-6 md:px-10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionTag className="mb-4">Our Capabilities</SectionTag>
          <h2
            className="font-display text-slate-800 leading-tight mb-4"
            style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
          >
            Built for the modern
            <br />
            <span className="text-blue-600">threat landscape</span>
          </h2>
          <p className="text-slate-500 text-base leading-relaxed">
            Every component designed to integrate seamlessly, giving you complete
            visibility and control across your entire security posture.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.title} variants={item}>
                <GlassCard className="p-6 h-full hover:shadow-lg hover:shadow-blue-100/50 transition-all duration-300 group cursor-default">
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-sm`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    {feature.badge && (
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                        {feature.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2 text-base group-hover:text-blue-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
