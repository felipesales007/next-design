"use client";

import { motion } from "framer-motion";
import { Activity, Globe } from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

const threatFeed = [
  { type: "Critical", actor: "APT-41", target: "Financial Services", region: "APAC", time: "2m ago", color: "bg-red-500" },
  { type: "High", actor: "Lazarus Group", target: "Crypto Exchanges", region: "Global", time: "8m ago", color: "bg-orange-500" },
  { type: "Medium", actor: "FIN7", target: "Retail POS", region: "North America", time: "15m ago", color: "bg-amber-500" },
  { type: "High", actor: "Sandworm", target: "Critical Infrastructure", region: "EMEA", time: "22m ago", color: "bg-orange-500" },
  { type: "Low", actor: "Generic Botnet", target: "SMB Credentials", region: "Global", time: "31m ago", color: "bg-blue-500" },
];

const indicators = [
  { label: "Active Campaigns", value: "247", delta: "+12 today" },
  { label: "IOCs Ingested", value: "2.1M", delta: "Last 24h" },
  { label: "CVEs Tracked", value: "89K", delta: "Enriched" },
  { label: "Threat Actors", value: "1,340", delta: "Profiled" },
];

export default function ThreatIntelligencePage() {
  return (
    <div className="">
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <SectionTag className="mb-4">Live Intelligence</SectionTag>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <h1
                className="font-display text-slate-800 leading-tight"
                style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
              >
                Global threat
                <br />
                <span className="text-blue-600">intelligence feed</span>
              </h1>
              <Button href="/contact" variant="primary" showArrow>
                Access Full Feed
              </Button>
            </div>
          </motion.div>

          {/* Metric cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {indicators.map((ind, i) => (
              <motion.div
                key={ind.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard className="p-5" strong>
                  <p className="text-xs text-slate-400 font-medium mb-1">{ind.label}</p>
                  <p className="font-display text-slate-800 text-3xl mb-1">{ind.value}</p>
                  <p className="text-xs text-blue-500">{ind.delta}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Live feed */}
          <GlassCard className="overflow-hidden" strong>
            <div className="flex items-center gap-3 p-5 border-b border-white/30">
              <Activity className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-sm font-medium text-slate-700">Live threat activity</span>
              <span className="ml-auto text-xs text-slate-400">Auto-refreshing</span>
            </div>
            <div className="divide-y divide-white/20">
              {threatFeed.map((threat, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 px-5 py-4 hover:bg-white/20 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                >
                  <div className={`w-2 h-2 rounded-full ${threat.color} flex-shrink-0`} />
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      threat.type === "Critical"
                        ? "bg-red-100 text-red-700"
                        : threat.type === "High"
                        ? "bg-orange-100 text-orange-700"
                        : threat.type === "Medium"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {threat.type}
                  </span>
                  <span className="text-sm font-medium text-slate-800 min-w-[100px]">{threat.actor}</span>
                  <span className="text-sm text-slate-500 flex-1">{threat.target}</span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Globe className="w-3 h-3" />
                    {threat.region}
                  </div>
                  <span className="text-xs text-slate-400 min-w-[60px] text-right">{threat.time}</span>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>
    </div>
  );
}
