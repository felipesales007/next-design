import { cn } from "@/lib/utils";

interface SectionTagProps {
  children: React.ReactNode;
  className?: string;
}

export default function SectionTag({ children, className }: SectionTagProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium",
        "bg-blue-600/15 text-blue-700 border border-blue-300/40 backdrop-blur-sm",
        className
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
      {children}
    </div>
  );
}
