"use client";

import { motion } from "framer-motion";
import SectionTag from "@/components/ui/SectionTag";

const integrations = [
  { name: "AWS", icon: "☁️" },
  { name: "Azure", icon: "🔷" },
  { name: "Google Cloud", icon: "🌐" },
  { name: "Splunk", icon: "📊" },
  { name: "CrowdStrike", icon: "🦅" },
  { name: "Okta", icon: "🔐" },
  { name: "Palo Alto", icon: "🛡️" },
  { name: "Datadog", icon: "📈" },
  { name: "Slack", icon: "💬" },
  { name: "Jira", icon: "📋" },
  { name: "GitHub", icon: "⚡" },
  { name: "ServiceNow", icon: "⚙️" },
];

export default function IntegrationsSection() {
  return (
    <section className="py-28 px-6 md:px-10 bg-white/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionTag className="mb-4 mx-auto">Integrations</SectionTag>
          <h2
            className="font-display text-slate-800 leading-tight mb-4"
            style={{ fontSize: "clamp(28px, 3.5vw, 44px)" }}
          >
            Works with your
            <span className="text-blue-600"> existing stack</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm leading-relaxed">
            150+ native integrations with zero friction deployment. BIRD augments your current tools
            rather than replacing them.
          </p>
        </motion.div>

        {/* Integration grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {integrations.map((integration, i) => (
            <motion.div
              key={integration.name}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 hover:bg-white/80 hover:shadow-md transition-all duration-200 cursor-default group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -3 }}
            >
              <span className="text-2xl">{integration.icon}</span>
              <span className="text-xs text-slate-500 font-medium text-center leading-tight group-hover:text-slate-700">
                {integration.name}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          className="text-center text-slate-400 text-sm mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          + 138 more integrations available in the marketplace
        </motion.p>
      </div>
    </section>
  );
}
