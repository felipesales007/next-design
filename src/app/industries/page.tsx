"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Landmark, ShoppingBag, Stethoscope, Factory, Plane } from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";
import GlassCard from "@/components/ui/GlassCard";

const industries = [
  {
    id: "finance",
    icon: Landmark,
    name: "Financial Services",
    color: "from-blue-400 to-blue-600",
    challenge: "Sophisticated fraud and regulatory compliance",
    description:
      "From trading floors to digital banking, financial institutions face some of the most relentless cyber threats. BIRD's AI models are trained on financial sector data to detect insider threats, fraud patterns, and advanced persistent threats specific to this vertical.",
    stats: [
      { value: "84%", label: "Reduction in false positives" },
      { value: "< 90s", label: "Average fraud detection" },
    ],
    clients: 87,
  },
  {
    id: "healthcare",
    icon: Stethoscope,
    name: "Healthcare",
    color: "from-teal-400 to-teal-600",
    challenge: "Patient data protection & medical device security",
    description:
      "Healthcare organizations hold the most sensitive human data on earth. BIRD ensures HIPAA compliance, protects connected medical devices, and guards against ransomware — which has become an existential threat for hospitals.",
    stats: [
      { value: "100%", label: "HIPAA compliance coverage" },
      { value: "Zero", label: "Patient data breaches" },
    ],
    clients: 52,
  },
  {
    id: "retail",
    icon: ShoppingBag,
    name: "Retail & E-commerce",
    color: "from-amber-400 to-orange-500",
    challenge: "POS security and customer data protection",
    description:
      "Protect payment data, customer PII, and supply chain integrity. BIRD's retail solution covers the full attack surface from point-of-sale to cloud infrastructure, with real-time fraud prevention.",
    stats: [
      { value: "42M+", label: "Transactions secured" },
      { value: "PCI DSS", label: "Level 1 compliant" },
    ],
    clients: 103,
  },
  {
    id: "government",
    icon: Building2,
    name: "Government & Defense",
    color: "from-slate-500 to-slate-700",
    challenge: "Nation-state threats and critical infrastructure",
    description:
      "Government agencies face the most advanced adversaries on earth. BIRD's defense-grade platform provides classified threat intelligence, air-gapped deployment options, and FedRAMP authorized cloud security.",
    stats: [
      { value: "FedRAMP", label: "Authorized" },
      { value: "IL4/IL5", label: "Impact level support" },
    ],
    clients: 31,
  },
  {
    id: "manufacturing",
    icon: Factory,
    name: "Manufacturing & OT",
    color: "from-purple-400 to-purple-600",
    challenge: "OT/IT convergence and supply chain risk",
    description:
      "Operational technology security requires a specialized approach. BIRD bridges the IT/OT gap, providing visibility into SCADA systems, PLCs, and industrial networks without disrupting production.",
    stats: [
      { value: "OT/IT", label: "Unified visibility" },
      { value: "ICS", label: "Native protocol support" },
    ],
    clients: 44,
  },
  {
    id: "aviation",
    icon: Plane,
    name: "Aviation & Transport",
    color: "from-sky-400 to-sky-600",
    challenge: "Safety-critical systems and passenger data",
    description:
      "When systems fail in aviation, lives are at risk. BIRD provides ultra-reliable protection for avionics networks, reservation systems, and ground control infrastructure with zero-tolerance for downtime.",
    stats: [
      { value: "99.999%", label: "Uptime guarantee" },
      { value: "24/7", label: "SOC coverage" },
    ],
    clients: 18,
  },
];

export default function IndustriesPage() {
  const [active, setActive] = useState(industries[0].id);
  const current = industries.find((i) => i.id === active)!;
  const Icon = current.icon;

  return (
    <div className="">
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <SectionTag className="mb-4 mx-auto">Industry Solutions</SectionTag>
            <h1
              className="font-display text-slate-800 leading-tight mb-4"
              style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            >
              Tailored for your
              <span className="text-blue-600"> industry</span>
            </h1>
          </motion.div>

          {/* Industry grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
            {industries.map((industry) => {
              const IIcon = industry.icon;
              return (
                <motion.button
                  key={industry.id}
                  onClick={() => setActive(industry.id)}
                  className={`p-4 rounded-2xl text-center transition-all duration-200 ${
                    active === industry.id
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                      : "bg-white/60 text-slate-600 hover:bg-white/80 border border-white/50"
                  }`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <IIcon className="w-6 h-6 mx-auto mb-2" />
                  <span className="text-xs font-medium leading-tight">{industry.name}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
            >
              <GlassCard className="p-8 md:p-12" strong>
                <div className="grid md:grid-cols-3 gap-10">
                  <div className="md:col-span-2">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${current.color} flex items-center justify-center mb-5 shadow-md`}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-blue-600 text-sm font-medium mb-2">{current.challenge}</p>
                    <h2 className="font-display text-slate-800 text-3xl mb-4">{current.name}</h2>
                    <p className="text-slate-500 leading-relaxed">{current.description}</p>
                    <p className="mt-4 text-sm text-slate-400">
                      <span className="font-semibold text-slate-600">{current.clients}</span> clients in this sector
                    </p>
                  </div>
                  <div className="space-y-4">
                    {current.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="p-6 rounded-2xl bg-slate-900 text-center"
                      >
                        <p className="font-display text-white text-3xl mb-1">{stat.value}</p>
                        <p className="text-slate-400 text-xs">{stat.label}</p>
                      </div>
                    ))}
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
