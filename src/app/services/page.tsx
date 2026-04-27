"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Eye, Lock, Zap, ChevronRight } from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

const services = [
  {
    id: "ai-defense",
    icon: Brain,
    color: "from-blue-400 to-blue-600",
    title: "AI-Powered Defense",
    tagline: "Autonomous threat detection & response",
    description:
      "Our AI engine processes over 10 billion events per day, correlating signals across your entire environment to surface real threats in milliseconds. Behavioral models trained on global threat intelligence adapt to your specific environment.",
    features: ["Real-time behavioral analysis", "Automated SOAR playbooks", "ML model retraining pipeline", "Cross-environment correlation"],
    metrics: { value: "10B+", label: "Events processed daily" },
  },
  {
    id: "threat-intel",
    icon: Eye,
    color: "from-purple-400 to-purple-600",
    title: "Threat Intelligence",
    tagline: "Global visibility, local precision",
    description:
      "Access the world's most comprehensive threat intelligence network. Real-time feeds from 6 continents, enriched with OSINT, dark web monitoring, and proprietary honeypot data.",
    features: ["Dark web monitoring", "IOC enrichment", "Threat actor profiling", "Campaign tracking"],
    metrics: { value: "2M+", label: "Threat indicators updated daily" },
  },
  {
    id: "zero-trust",
    icon: Lock,
    color: "from-slate-400 to-slate-700",
    title: "Zero Trust Platform",
    tagline: "Never trust, always verify",
    description:
      "Deploy full zero trust architecture across your workforce, workloads, and workplace. Continuous verification of every user, device, and connection with adaptive policy enforcement.",
    features: ["Identity-aware access", "Microsegmentation", "Device posture checks", "Continuous risk scoring"],
    metrics: { value: "99.97%", label: "Authentication accuracy" },
  },
  {
    id: "incident",
    icon: Zap,
    color: "from-amber-400 to-orange-500",
    title: "Incident Response",
    tagline: "Contain. Investigate. Recover.",
    description:
      "When incidents occur, every second counts. BIRD's automated response playbooks contain threats in under 2 minutes while our expert team guides your recovery.",
    features: ["Automated containment", "Digital forensics", "Breach reconstruction", "Legal-ready reporting"],
    metrics: { value: "<2min", label: "Average containment time" },
  },
];

export default function ServicesPage() {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((s) => s.id === active)!;
  const Icon = current.icon;

  return (
    <div className="">
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <SectionTag className="mb-4 mx-auto">Our Solutions</SectionTag>
            <h1
              className="font-display text-slate-800 leading-tight mb-4"
              style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            >
              Security that
              <span className="text-blue-600"> adapts to you</span>
            </h1>
            <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
              Four integrated platforms, one unified console. Deploy individually or as a complete suite.
            </p>
          </motion.div>

          {/* Tab selector */}
          <div className="flex flex-wrap gap-3 mb-10 justify-center">
            {services.map((service) => {
              const SIcon = service.icon;
              return (
                <button
                  key={service.id}
                  onClick={() => setActive(service.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    active === service.id
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "bg-white/60 text-slate-600 hover:bg-white/80 border border-white/50"
                  }`}
                >
                  <SIcon className="w-4 h-4" />
                  {service.title}
                </button>
              );
            })}
          </div>

          {/* Active service detail */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <GlassCard className="p-8 md:p-12" strong>
                <div className="grid md:grid-cols-2 gap-10 items-start">
                  <div>
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-blue-600 text-sm font-medium mb-2">{current.tagline}</p>
                    <h2 className="font-display text-slate-800 text-3xl md:text-4xl mb-4">{current.title}</h2>
                    <p className="text-slate-500 leading-relaxed mb-8">{current.description}</p>
                    <Button href="/contact" variant="primary" showArrow>
                      Request a Demo
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {/* Key metric */}
                    <div className="p-6 rounded-2xl bg-slate-900 text-center mb-6">
                      <p
                        className="font-display text-white mb-1"
                        style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
                      >
                        {current.metrics.value}
                      </p>
                      <p className="text-slate-400 text-sm">{current.metrics.label}</p>
                    </div>

                    {/* Feature list */}
                    <h4 className="font-semibold text-slate-700 text-sm">Key capabilities</h4>
                    <ul className="space-y-2">
                      {current.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-3 text-slate-600 text-sm">
                          <ChevronRight className="w-4 h-4 text-blue-500 flex-shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
