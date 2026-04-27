"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Shield, Globe, ArrowUpRight } from "lucide-react";
import type { HeroConfig } from "@/types";
import { navItems } from "@/config/site";
import { cn } from "@/lib/utils";

interface HeroSceneProps extends HeroConfig { className?: string }

/**
 * HeroScene — cinematic intro configurável.
 *
 * Troca o visual em src/config/site.ts → defaultHeroConfig:
 *   imageSrc  → URL da foto (Unsplash ou local /public/...)
 *   displayWord → palavra gigante no fundo (ex: "BLUEBIRD", "PEAK", "WAVE")
 *   bgFrom/bgTo → gradiente do fundo
 *
 * Sequência de animação:
 *   0.0s  card aparece, pássaro entra minúsculo da direita
 *   0.8s  pássaro desliza para o centro (flying)
 *   1.8s  zoom-in — pássaro ocupa metade direita (landing)
 *   2.7s  texto surge com stagger, cards flutuam (settled)
 *   ∞     pássaro flutua suavemente
 */
export default function HeroScene({
  imageSrc, imageAlt, displayWord,
  headline, headlineAccent, subheadline,
  bgFrom, bgTo, primaryCTA, secondaryCTA,
  floatingCards = [], className = "",
}: HeroSceneProps) {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"enter"|"flying"|"landing"|"settled">("enter");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("flying"),  800);
    const t2 = setTimeout(() => setPhase("landing"), 1900);
    const t3 = setTimeout(() => setPhase("settled"), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const isLanding = phase === "landing" || phase === "settled";
  const isSettled = phase === "settled";

  /* ─ card border: subtle white edge ─ */
  const cardBg = `linear-gradient(150deg, ${bgFrom}f0 0%, ${bgTo}d8 100%)`;

  return (
    <section
      className={`relative w-full overflow-hidden ${className}`}
      style={{ minHeight: "100vh", background: `linear-gradient(160deg, ${bgFrom} 0%, ${bgTo} 100%)` }}
    >
      {/* ambient glow */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: bgTo, filter: "blur(110px)", opacity: 0.5 }} />

      {/* ── outer padding — creates the "card on background" look ── */}
      <div className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-4 sm:py-6"
           style={{ minHeight: "100vh" }}>

        {/* ═══════════════ CARD ═══════════════ */}
        <motion.div
          className="relative w-full rounded-[24px] sm:rounded-[32px] overflow-hidden"
          style={{ height: "calc(100svh - 32px)", maxHeight: 900, background: cardBg }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >

          {/* ── Navbar inside card ── */}
          <motion.header
            className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-5 sm:px-8 pt-5 sm:pt-7"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: isSettled ? 1 : 0, y: isSettled ? 0 : -10 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <Link href="/" className="shrink-0">
              <BirdLogo />
            </Link>

            {/* desktop nav */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-sm transition-all duration-200",
                    pathname === item.href
                      ? "bg-white/20 text-white font-medium border border-white/30"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  )}>
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="hidden sm:block">
              <span className="px-4 py-1.5 rounded-full bg-white/90 text-slate-700 text-sm font-medium cursor-pointer hover:bg-white transition-colors shadow-sm">
                Resources
              </span>
            </div>
          </motion.header>

          {/* ── Giant background word ── */}
          <motion.div
            className="absolute inset-0 flex items-center pointer-events-none select-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: isLanding ? 1 : 0 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          >
            <span
              className="font-display text-white/[0.11] leading-none tracking-tight whitespace-nowrap"
              style={{ fontSize: "clamp(90px, 16vw, 280px)", paddingLeft: "2vw" }}
            >
              {displayWord}
            </span>
          </motion.div>

          {/* ── Bird — cinematic flight ── */}
          <BirdFlight imageSrc={imageSrc} imageAlt={imageAlt} bgFrom={bgFrom} bgTo={bgTo} phase={phase} />

          {/* ── Left text block ── */}
          <div className="absolute bottom-0 left-0 z-10 p-6 sm:p-10 max-w-sm sm:max-w-md">
            <HeroText
              headline={headline}
              headlineAccent={headlineAccent}
              subheadline={subheadline}
              primaryCTA={primaryCTA}
              secondaryCTA={secondaryCTA}
              show={isSettled}
            />
          </div>

          {/* ── Floating cards row (bottom right) ── */}
          <AnimatePresence>
            {isSettled && (
              <FloatingRow
                cards={floatingCards}
                bgFrom={bgFrom}
              />
            )}
          </AnimatePresence>

          {/* ── Active users pill (mid right) ── */}
          <AnimatePresence>
            {isSettled && <ActiveUsersPill />}
          </AnimatePresence>

        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isSettled ? 1 : 0 }}
        transition={{ delay: 0.9 }}
      >
        <span className="text-white/30 text-[9px] tracking-[0.22em] uppercase">scroll</span>
        <motion.div className="w-px h-6 bg-white/20"
          animate={{ scaleY: [1, 0.2, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   BirdFlight
   ═══════════════════════════════════════════════════════ */
function BirdFlight({ imageSrc, imageAlt, bgFrom, bgTo, phase }: {
  imageSrc: string; imageAlt: string;
  bgFrom: string; bgTo: string;
  phase: string;
}) {
  const map: Record<string, object> = {
    enter:   { x: "60%", y: "12%", scale: 0.16, rotate: -14, opacity: 0,   filter: "blur(6px)" },
    flying:  { x: "15%", y: "-4%", scale: 0.52, rotate:  -3, opacity: 1,   filter: "blur(1px)" },
    landing: { x: "0%",  y: "0%",  scale: 1,    rotate:   0, opacity: 1,   filter: "blur(0px)" },
    settled: { x: "0%",  y: ["0%", "-0.7%", "0%"] as unknown as string,
               scale: 1, rotate: 0, opacity: 1, filter: "blur(0px)" },
  };

  const tx: Record<string, object> = {
    enter:   { duration: 0 },
    flying:  { duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] },
    landing: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
    settled: {
      y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
      default: { duration: 0.4 },
    },
  };

  return (
    <motion.div
      className="absolute right-0 top-0 bottom-0 pointer-events-none"
      style={{ width: "62%", transformOrigin: "50% 50%" }}
      animate={map[phase] ?? map.settled}
      transition={tx[phase] ?? tx.settled}
    >
      {/* speed-blur overlay while flying */}
      <AnimatePresence>
        {(phase === "enter" || phase === "flying") && (
          <motion.div className="absolute inset-0 z-10"
            style={{ background: `linear-gradient(to left, transparent 20%, ${bgFrom}70 100%)` }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }} />
        )}
      </AnimatePresence>

      {/* photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageSrc} alt={imageAlt} draggable={false}
        className="w-full h-full object-cover object-center"
        style={{ display: "block" }} />

      {/* left blend */}
      <motion.div className="absolute inset-y-0 left-0 w-40 pointer-events-none"
        style={{ background: `linear-gradient(to right, ${bgFrom}ee 0%, transparent 100%)` }}
        animate={{ opacity: (phase === "landing" || phase === "settled") ? 1 : 0 }}
        transition={{ duration: 1 }} />

      {/* bottom blend */}
      <motion.div className="absolute bottom-0 left-0 right-0 h-56 pointer-events-none"
        style={{ background: `linear-gradient(to top, ${bgFrom}cc 0%, transparent 100%)` }}
        animate={{ opacity: (phase === "landing" || phase === "settled") ? 1 : 0 }}
        transition={{ duration: 1 }} />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   Hero text — stagger reveal
   ═══════════════════════════════════════════════════════ */
const sc = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };
const si = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

function HeroText({ headline, headlineAccent, subheadline, primaryCTA, secondaryCTA, show }:
  Pick<HeroConfig,"headline"|"headlineAccent"|"subheadline"|"primaryCTA"|"secondaryCTA"> & { show: boolean }) {
  return (
    <motion.div variants={sc} initial="hidden" animate={show ? "show" : "hidden"} className="space-y-4 sm:space-y-5">
      <motion.h1 variants={si}
        className="font-display text-white leading-[1.04]"
        style={{ fontSize: "clamp(32px, 4.5vw, 62px)" }}
      >
        {headline}
        {headlineAccent && <><br /><span className="text-white/52">{headlineAccent}</span></>}
      </motion.h1>

      <motion.p variants={si} className="text-white/58 text-sm leading-relaxed max-w-[260px]">
        {subheadline}
      </motion.p>

      <motion.div variants={si} className="flex items-center gap-3 flex-wrap pt-1">
        {primaryCTA && (
          <Link href={primaryCTA.href}
            className="inline-flex items-center gap-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all">
            {primaryCTA.label}
            <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        )}
        {secondaryCTA && (
          <Link href={secondaryCTA.href}
            className="inline-flex items-center bg-white/82 hover:bg-white active:scale-95 text-slate-800 text-sm font-medium px-5 py-2.5 rounded-full border border-white/50 backdrop-blur-sm transition-all">
            {secondaryCTA.label}
          </Link>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   Floating cards — 3 side-by-side at the bottom right
   exactly as in the reference design
   ═══════════════════════════════════════════════════════ */
type CardDef = {
  id: string; label?: string; title?: string; description?: string;
  stat?: string; statLabel?: string; icon?: string; position?: string;
};

function FloatingRow({ cards, bgFrom }: { cards: CardDef[]; bgFrom: string }) {
  const security = cards.find(c => c.id === "security");
  const ai       = cards.find(c => c.id === "ai-agent");
  const stat     = cards.find(c => c.id === "stat");

  function enter(delay: number) {
    return {
      initial: { opacity: 0, y: 20, scale: 0.93 } as object,
      animate: { opacity: 1, y: 0,  scale: 1    } as object,
      exit:    { opacity: 0 } as object,
      transition: { delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    };
  }

  return (
    /* Row anchored bottom-right, stops before the right edge */
    <div className="absolute bottom-6 right-4 sm:right-6 z-20 flex items-end gap-3 flex-wrap-reverse justify-end"
         style={{ maxWidth: "70%" }}>

      {/* Security card — dark glass */}
      {security && (
        <motion.div {...enter(0.05)} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
          <div style={{
            background: "rgba(16,24,48,0.58)",
            backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 20, padding: "16px 18px", minWidth: 185,
          }}>
            {security.label && (
              <div className="flex items-center justify-between mb-3">
                <span style={{
                  fontSize: 10, fontWeight: 500, padding: "3px 10px", borderRadius: 999,
                  background: "rgba(255,255,255,0.10)", color: "rgba(255,255,255,0.60)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}>
                  {security.label}
                </span>
                <ArrowUpRight style={{ width: 14, height: 14, color: "rgba(255,255,255,0.25)" }} />
              </div>
            )}
            <div className="flex items-center gap-3">
              <div style={{
                width: 42, height: 42, borderRadius: 12, flexShrink: 0,
                background: "rgba(255,255,255,0.08)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Shield style={{ width: 20, height: 20, color: "rgba(255,255,255,0.70)" }} />
              </div>
              <p style={{ color: "white", fontSize: 13, fontWeight: 500, lineHeight: 1.35 }}>
                {security.title}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* AI Agent card — white */}
      {ai && (
        <motion.div {...enter(0.15)} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
          <div style={{
            background: "rgba(255,255,255,0.93)",
            backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.65)",
            borderRadius: 20, padding: "18px", width: 185,
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14,
                background: "linear-gradient(135deg,#60a5fa,#2563eb)",
                boxShadow: "0 4px 14px rgba(37,99,235,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Globe style={{ width: 20, height: 20, color: "white" }} />
              </div>
              <ArrowUpRight style={{ width: 14, height: 14, color: "#cbd5e1", marginTop: 2 }} />
            </div>
            <p style={{ color: "#1e293b", fontSize: 14, fontWeight: 600, lineHeight: 1.3, marginBottom: 5 }}>
              {ai.title}
            </p>
            {ai.description && (
              <p style={{ color: "#94a3b8", fontSize: 11, lineHeight: 1.45 }}>
                {ai.description}
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Stat card — semi-transparent */}
      {stat && (
        <motion.div {...enter(0.25)} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
          <div style={{
            background: "rgba(255,255,255,0.22)",
            backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.30)",
            borderRadius: 20, padding: "18px", width: 185,
          }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
              <span className="font-display text-white"
                style={{ fontSize: "clamp(28px, 3vw, 44px)", lineHeight: 1 }}>
                {stat.stat}
              </span>
              <ArrowUpRight style={{ width: 14, height: 14, color: "rgba(255,255,255,0.30)", marginTop: 6 }} />
            </div>
            {stat.statLabel && (
              <p style={{ color: "rgba(255,255,255,0.48)", fontSize: 11, lineHeight: 1.45, marginTop: 8 }}>
                {stat.statLabel}
              </p>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Active users pill
   ═══════════════════════════════════════════════════════ */
function ActiveUsersPill() {
  return (
    <motion.div
      className="absolute z-20"
      style={{ bottom: "calc(6px + 170px)", right: 24 }}
      initial={{ opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ delay: 0.35, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* pill */}
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "7px 14px 7px 8px",
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
        border: "1px solid rgba(255,255,255,0.50)",
        borderRadius: 999,
      }}>
        {/* avatars */}
        <div style={{ display: "flex" }}>
          {["#d4956a","#5a7db8","#6e9e6a","#c07070"].map((bg, i) => (
            <div key={i} style={{
              width: 28, height: 28, borderRadius: "50%", background: bg,
              border: "2px solid rgba(255,255,255,0.7)",
              marginLeft: i === 0 ? 0 : -8,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, fontWeight: 600, color: "white",
            }}>
              {["S","M","A","J"][i]}
            </div>
          ))}
        </div>
        <span style={{ fontSize: 12, color: "#475569", whiteSpace: "nowrap" }}>
          Active Users <strong style={{ color: "#1e293b" }}>+323</strong>
        </span>
      </div>
    </motion.div>
  );
}

/* ── Logo ── */
function BirdLogo() {
  return (
    <svg width="32" height="22" viewBox="0 0 32 22" fill="none">
      <path d="M2 18C6 10 12 4 20 2C26 0.5 30 3 31 7C28 6 24 7 20 10C16 13 14 17 16 20C12 20 8 19 6 17C4 19 2 20 2 18Z"
        fill="white" fillOpacity="0.88" />
    </svg>
  );
}
