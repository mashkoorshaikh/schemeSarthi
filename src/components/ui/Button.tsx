import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'on-color' | 'outline' | 'ghost' | 'link' | 'teal' | 'pink' | 'ochre';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading = false, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-extrabold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer";

    const variants = {
      // DESIGN.md button-primary: #0a0a0a bg, white text, 12px radius
      primary: "bg-[#0A0A0A] text-white hover:bg-[#1F1F1F] active:bg-[#0A0A0A] focus-visible:ring-black shadow-sm rounded-xl",
      // DESIGN.md button-secondary: #FAF5E8 canvas bg, ink text, 2px hairline
      secondary: "bg-[#FAF5E8] text-[#0A0A0A] border-2 border-[#DED5C2] hover:bg-[#F5F0E0] active:bg-[#EBE6D6] focus-visible:ring-black rounded-xl shadow-xs",
      // DESIGN.md button-on-color: white bg, ink text, for saturated cards
      'on-color': "bg-white text-[#0A0A0A] hover:bg-[#FAF5E8] active:bg-[#F5F0E0] shadow-sm rounded-xl border border-black/10",
      // Outline with visible border
      outline: "bg-[#FFFAF0] text-[#0A0A0A] border-2 border-[#DED5C2] hover:bg-[#FAF5E8] active:bg-[#F5F0E0] focus-visible:ring-black rounded-xl",
      ghost: "text-[#0A0A0A] hover:bg-[#FAF5E8] active:bg-[#F5F0E0] rounded-xl",
      link: "text-[#0A0A0A] underline-offset-4 hover:underline p-0 h-auto font-bold",
      // Saturated brand variants
      teal: "bg-[#1A3A3A] text-white hover:bg-[#0A1A1A] shadow-sm rounded-xl",
      pink: "bg-[#FF4D8B] text-white hover:opacity-90 shadow-sm rounded-xl",
      ochre: "bg-[#E8B94A] text-black hover:bg-[#D9A536] shadow-sm rounded-xl border border-black/10",
    };

    const sizes = {
      sm: "h-9 px-3.5 text-xs gap-1.5 rounded-lg",
      md: "h-11 px-5 text-sm gap-2 rounded-xl", // DESIGN.md 44px height, 12px radius, 12x20 padding
      lg: "h-12 px-7 text-base gap-2.5 rounded-xl",
      icon: "h-11 w-11 p-0 rounded-xl",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
