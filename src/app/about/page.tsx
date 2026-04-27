"use client";

import { motion } from "framer-motion";
import SectionTag from "@/components/ui/SectionTag";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Users, Target, Award, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Precision First",
    description: "Every alert is meaningful. We eliminate noise so your team can focus on what matters.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    description: "Our R&D team releases model updates weekly, keeping your defenses ahead of emerging threats.",
  },
  {
    icon: Users,
    title: "Human-Centered AI",
    description: "AI augments your security team — never replaces the expertise and judgment of your people.",
  },
  {
    icon: Award,
    title: "Proven Excellence",
    description: "Recognized by Gartner, Forrester, and IDC as a top performer in AI security platforms.",
  },
];

const team = [
  { name: "Elena Marsh", role: "CEO & Co-Founder", initials: "EM", color: "from-blue-400 to-blue-600" },
  { name: "David Okonkwo", role: "CTO & Co-Founder", initials: "DO", color: "from-purple-400 to-purple-600" },
  { name: "Priya Nair", role: "Chief Security Officer", initials: "PN", color: "from-teal-400 to-teal-600" },
  { name: "James Liu", role: "Head of AI Research", initials: "JL", color: "from-orange-400 to-orange-600" },
];

export default function AboutPage() {
  return (
    <div className="">
      {/* Hero */}
      <section className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <SectionTag className="mb-6">Our Story</SectionTag>
            <h1
              className="font-display text-slate-800 leading-tight mb-6"
              style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
            >
              Built by security experts,
              <br />
              <span className="text-blue-600">for security experts</span>
            </h1>
            <p className="text-slate-500 text-lg leading-relaxed mb-8 max-w-xl">
              BIRD was founded in 2021 by a team of former intelligence analysts, threat hunters, and
              ML engineers who believed that AI could fundamentally change the economics of enterprise security.
            </p>
            <Button href="/contact" variant="primary" size="lg" showArrow>
              Work with us
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 md:px-10 bg-white/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="font-display text-slate-800 text-3xl mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            What we stand for
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <GlassCard className="p-7 h-full">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-slate-800 mb-2">{value.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{value.description}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="font-display text-slate-800 text-3xl mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Leadership team
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard className="p-6 text-center" strong>
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-semibold text-lg mx-auto mb-4`}
                  >
                    {member.initials}
                  </div>
                  <p className="font-semibold text-slate-800 text-sm">{member.name}</p>
                  <p className="text-slate-400 text-xs mt-1">{member.role}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
