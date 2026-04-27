"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  showArrow?: boolean;
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", href, showArrow, children, className, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

    const variants = {
      primary:
        "bg-blue-600 text-white hover:bg-blue-700 active:scale-95 rounded-full",
      secondary:
        "bg-white/80 text-slate-800 hover:bg-white active:scale-95 rounded-full border border-white/50 backdrop-blur-sm",
      ghost:
        "text-white/80 hover:text-white hover:bg-white/10 rounded-lg",
    };

    const sizes = {
      sm: "text-sm px-4 py-2",
      md: "text-sm px-6 py-3",
      lg: "text-base px-8 py-4",
    };

    const classes = cn(base, variants[variant], sizes[size], className);

    const content = (
      <>
        {children}
        {showArrow && variant === "primary" && (
          <span className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        )}
      </>
    );

    if (href) {
      return (
        <Link href={href} className={classes}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
