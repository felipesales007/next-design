import Image from "next/image";
import { cn } from "@/lib/utils";

interface Avatar {
  src: string;
  alt: string;
}

interface AvatarStackProps {
  avatars: Avatar[];
  count?: number;
  label?: string;
  className?: string;
}

export default function AvatarStack({ avatars, count, label, className }: AvatarStackProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex -space-x-3">
        {avatars.map((avatar, i) => (
          <div
            key={i}
            className="w-10 h-10 rounded-full border-2 border-white/60 overflow-hidden relative ring-1 ring-white/30"
          >
            <Image src={avatar.src} alt={avatar.alt} fill className="object-cover" />
          </div>
        ))}
      </div>
      {(count || label) && (
        <div className="glass px-4 py-2 rounded-full text-sm font-medium text-slate-700">
          {label && <span className="text-slate-500 mr-1">{label}</span>}
          {count && <span className="font-semibold text-slate-800">+{count}</span>}
        </div>
      )}
    </div>
  );
}
