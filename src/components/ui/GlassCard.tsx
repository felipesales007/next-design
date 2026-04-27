import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  strong?: boolean;
  onClick?: () => void;
}

export default function GlassCard({ children, className, strong = false, onClick }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-2xl",
        strong
          ? "bg-white/80 backdrop-blur-xl border border-white/55 shadow-sm shadow-black/[0.04]"
          : "bg-white/52 backdrop-blur-lg border border-white/40",
        onClick && "cursor-pointer hover:bg-white/60 transition-colors duration-200",
        className
      )}
    >
      {children}
    </div>
  );
}
