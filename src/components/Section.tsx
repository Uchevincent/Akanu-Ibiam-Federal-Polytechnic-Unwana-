import React from "react";
import { cn } from "../lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  title?: string;
  subtitle?: string;
  centered?: boolean;
}

export default function Section({ 
  children, 
  className, 
  containerClassName, 
  id, 
  title, 
  subtitle, 
  centered = false 
}: SectionProps) {
  return (
    <section id={id} className={cn("py-16 md:py-24", className)}>
      <div className={cn("container mx-auto px-4", containerClassName)}>
        {(title || subtitle) && (
          <div className={cn("mb-12 md:mb-16", centered && "text-center max-w-3xl mx-auto")}>
            {subtitle && (
              <span className="text-blue-600 dark:text-blue-400 font-bold text-sm uppercase tracking-widest mb-3 block">
                {subtitle}
              </span>
            )}
            {title && (
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                {title}
              </h2>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
