import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ children, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-10", className)}>
      <h2 className="flex items-center w-fit mx-auto bg-brand-purple text-white font-lexend font-bold text-sm sm:text-base py-2.5 rounded-lg overflow-hidden">
        <span className="h-0.5 w-10 bg-white/60" />
        <span className="whitespace-nowrap px-2">{children}</span>
        <span className="h-0.5 w-10 bg-white/60" />
      </h2>
      {subtitle && (
        <p className="text-xs uppercase tracking-widest text-brand-teal font-medium mt-3">
          {subtitle}
        </p>
      )}
    </div>
  );
}
