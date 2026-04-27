"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle } from "lucide-react";
import SectionTag from "@/components/ui/SectionTag";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";

const contactInfo = [
  { icon: Mail, label: "Email", value: "hello@bird.security", href: "mailto:hello@bird.security" },
  { icon: Phone, label: "Phone", value: "+1 (555) 000-0000", href: "tel:+15550000000" },
  { icon: MapPin, label: "HQ", value: "San Francisco, CA", href: "#" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="">
      <section className="py-16 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <SectionTag className="mb-4 mx-auto">Get in touch</SectionTag>
            <h1
              className="font-display text-slate-800 leading-tight mb-4"
              style={{ fontSize: "clamp(32px, 4.5vw, 56px)" }}
            >
              Let&apos;s start a
              <span className="text-blue-600"> conversation</span>
            </h1>
            <p className="text-slate-500 max-w-md mx-auto leading-relaxed">
              Whether you want a demo, have a security question, or just want to explore what&apos;s possible.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact info */}
            <motion.div
              className="space-y-5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <GlassCard key={info.label} className="p-5 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{info.label}</p>
                      <a href={info.href} className="text-slate-800 font-medium hover:text-blue-600 transition-colors">
                        {info.value}
                      </a>
                    </div>
                  </GlassCard>
                );
              })}

              {/* Map placeholder */}
              <GlassCard className="p-6 aspect-video flex items-center justify-center bg-slate-100/50">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm">San Francisco, California</p>
                  <p className="text-slate-400 text-xs">One Market Plaza, Suite 3600</p>
                </div>
              </GlassCard>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <GlassCard className="p-8" strong>
                {submitted ? (
                  <motion.div
                    className="flex flex-col items-center justify-center py-12 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <CheckCircle className="w-12 h-12 text-blue-500 mb-4" />
                    <h3 className="font-display text-slate-800 text-2xl mb-2">Message sent!</h3>
                    <p className="text-slate-500 text-sm">We&apos;ll be in touch within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { key: "name", label: "Full name", type: "text", placeholder: "Elena Marsh" },
                        { key: "email", label: "Work email", type: "email", placeholder: "elena@company.com" },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-xs font-medium text-slate-600 mb-1.5">
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            required
                            value={form[field.key as keyof typeof form]}
                            onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border border-white/40 bg-white/50 text-slate-800 text-sm placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40 focus:border-blue-300 transition-all"
                          />
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">Company</label>
                      <input
                        type="text"
                        placeholder="Your company"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-white/40 bg-white/50 text-slate-800 text-sm placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40 focus:border-blue-300 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1.5">Message</label>
                      <textarea
                        rows={5}
                        placeholder="Tell us about your security challenges..."
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-white/40 bg-white/50 text-slate-800 text-sm placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400/40 focus:border-blue-300 transition-all resize-none"
                      />
                    </div>
                    <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
                      <Send className="w-4 h-4" />
                      Send Message
                    </Button>
                  </form>
                )}
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
