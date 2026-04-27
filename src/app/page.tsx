import { HeroScene } from "@/components/hero";
import FeaturesSection from "@/components/sections/FeaturesSection";
import StatsSection from "@/components/sections/StatsSection";
import IntegrationsSection from "@/components/sections/IntegrationsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";
import { defaultHeroConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      {/*
       * ── TROCAR O HERO ──────────────────────────────────────────────────
       * Edite src/config/site.ts → defaultHeroConfig
       *
       * Exemplos prontos (só troque os campos):
       *   Montanha → imageSrc: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=90"
       *              displayWord: "PEAK"  bgFrom: "#8fa8b8"  bgTo: "#b0c8d4"
       *
       *   Árvore   → imageSrc: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=900&q=90"
       *              displayWord: "TREE"  bgFrom: "#7a9e8a"  bgTo: "#a8c4b0"
       *
       *   Oceano   → imageSrc: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=900&q=90"
       *              displayWord: "WAVE"  bgFrom: "#6a9fb8"  bgTo: "#9dc4d8"
       * ───────────────────────────────────────────────────────────────────
       */}
      <HeroScene {...defaultHeroConfig} />

      {/* Sections abaixo do hero — fundo claro contínuo */}
      <div style={{ background: "linear-gradient(180deg, #d8e8f4 0%, #edf4fa 40%, #f5f8fb 100%)" }}>
        <FeaturesSection />
        <StatsSection />
        <IntegrationsSection />
        <TestimonialsSection />
        <CTASection />
      </div>
    </>
  );
}
