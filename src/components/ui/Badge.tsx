import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'teal' | 'peach' | 'ochre' | 'lavender' | 'pink' | 'mint' | 'outline';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    // DESIGN.md badge-pill: surface-card background, ink text, pill rounded
    default: "bg-surface-card text-ink border border-hairline",
    secondary: "bg-surface-soft text-body-strong border border-hairline",
    teal: "bg-brand-teal text-white border-transparent",
    peach: "bg-brand-peach text-ink border-transparent",
    ochre: "bg-brand-ochre text-ink border-transparent",
    lavender: "bg-brand-lavender text-ink border-transparent",
    pink: "bg-brand-pink text-white border-transparent",
    mint: "bg-brand-mint text-ink border-transparent",
    outline: "text-ink border border-hairline bg-transparent",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-pill px-3 py-1 text-xs font-medium transition-colors select-none",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
