"use client";

import { cn } from "@/lib/utils";

interface CaseNumberProps {
  caseNumber: string;
  className?: string;
  variant?: "default" | "large" | "small";
}

export function CaseNumber({
  caseNumber,
  className,
  variant = "default",
}: CaseNumberProps) {
  const sizes = {
    default: "text-sm md:text-base",
    large: "text-lg md:text-xl",
    small: "text-xs",
  };

  return (
    <div
      className={cn(
        "font-cour tracking-wider text-court-gold-light/80",
        sizes[variant],
        className
      )}
    >
      {caseNumber}
    </div>
  );
}

interface CaseNumberBadgeProps {
  caseNumber: string;
  className?: string;
}

export function CaseNumberBadge({
  caseNumber,
  className,
}: CaseNumberBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 bg-court-robe/80 backdrop-blur-sm rounded-full border border-court-gold/30",
        className
      )}
    >
      <div className="w-2 h-2 bg-court-gold rounded-full animate-pulse"></div>
      <span className="font-cour text-court-gold text-sm tracking-wider">
        {caseNumber}
      </span>
    </div>
  );
}
