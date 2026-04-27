import InnerNavbar from "@/components/layout/InnerNavbar";

export default function ThreatIntelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #e8f0f7 0%, #f0f6fc 100%)" }}>
      <InnerNavbar />
      {children}
    </div>
  );
}
