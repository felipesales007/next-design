import type { Metadata } from "next";
import { Marko_One, Host_Grotesk } from "next/font/google";
import "@/styles/globals.css";
import Footer from "@/components/layout/Footer";

const markoOne = Marko_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const hostGrotesk = Host_Grotesk({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BIRD — Innovation & Security",
  description:
    "We are at the forefront of merging cutting-edge technology with AI-powered security. Protect your enterprise with next-generation threat intelligence.",
  keywords: ["security", "AI", "threat intelligence", "enterprise", "cybersecurity"],
  openGraph: {
    title: "BIRD — Innovation & Security",
    description: "AI-powered security for the modern enterprise.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${markoOne.variable} ${hostGrotesk.variable}`}>
      <body className="antialiased">
        {/* Navbar is rendered per-page:
            – HomePage: nav lives inside HeroScene card (design fidelity)
            – Other pages: InnerNavbar is imported directly in each layout  */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
