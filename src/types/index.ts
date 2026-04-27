export interface NavItem {
  label: string;
  href: string;
}

export interface HeroConfig {
  /** URL or path to the main visual (bird, tree, mountain, etc.) */
  imageSrc: string;
  imageAlt: string;
  /** Large display word shown as background text (e.g. "BIRD") */
  displayWord: string;
  /** Main headline */
  headline: string;
  /** Highlighted part of the headline (rendered in accent style) */
  headlineAccent?: string;
  /** Subheading text */
  subheadline: string;
  /** Gradient from/to for background */
  bgFrom: string;
  bgTo: string;
  /** CTA buttons */
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  /** Optional floating cards */
  floatingCards?: FloatingCard[];
}

export interface FloatingCard {
  id: string;
  label?: string;
  title: string;
  description?: string;
  stat?: string;
  statLabel?: string;
  icon?: string;
  position: "bottom-left" | "bottom-right" | "top-right" | "top-left";
}

export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
}

export interface StatItem {
  value: string;
  label: string;
}
