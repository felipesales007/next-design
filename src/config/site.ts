import type { NavItem, HeroConfig } from "@/types";

export const siteConfig = {
  name: "BIRD",
  description: "Innovation & Security — AI-powered protection for the modern enterprise.",
  url: "https://bird.security",
};

export const navItems: NavItem[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "services", href: "/services" },
  { label: "industries", href: "/industries" },
  { label: "threat intelligence", href: "/threat-intelligence" },
  { label: "contact", href: "/contact" },
];

export const defaultHeroConfig: HeroConfig = {
  /*
   * ─── TROCAR O VISUAL ────────────────────────────────────────────────────
   * Bluebird (padrão):
   *   imageSrc: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200&q=95&fit=crop&crop=center"
   *   displayWord: "BLUEBIRD"   bgFrom: "#b8cfe0"  bgTo: "#cfe2ef"
   *
   * Montanha:
   *   imageSrc: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=95&fit=crop"
   *   displayWord: "PEAK"       bgFrom: "#8fa8b8"  bgTo: "#b0c8d4"
   *
   * Árvore:
   *   imageSrc: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1200&q=95&fit=crop"
   *   displayWord: "TREE"       bgFrom: "#7a9e8a"  bgTo: "#a8c4b0"
   * ─────────────────────────────────────────────────────────────────────────
   */
  imageSrc:
    "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200&q=95&fit=crop&crop=center",
  imageAlt: "Blue bird — symbol of speed and intelligence",
  displayWord: "BLUEBIRD",
  headline: "Innovation",
  headlineAccent: "& security",
  subheadline: "We are at the forefront of merging cutting-edge technology",
  bgFrom: "#b8cfe0",
  bgTo: "#cfe2ef",
  primaryCTA: { label: "Our Solutions", href: "/services" },
  secondaryCTA: { label: "Contact us", href: "/contact" },
  floatingCards: [
    {
      id: "security",
      label: "Perfect Security",
      title: "AI ensures total protection",
      position: "bottom-left",
      icon: "shield",
    },
    {
      id: "ai-agent",
      title: "Integrated AI Agent",
      description: "Integrated AI agent for personalized client experiences.",
      position: "bottom-right",
      icon: "globe",
    },
    {
      id: "stat",
      stat: "42%",
      statLabel: "Join us in redefining the future of security with innovative solutions",
      position: "bottom-right",
    },
  ],
};
