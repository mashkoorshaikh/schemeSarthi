import { forwardRef, InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  icon?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', error, icon, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#1A3A3A]">
            {icon}
          </div>
        )}
        <input
          type={type}
          ref={ref}
          className={cn(
            // High visibility input: 44px height, 12px radius, white fill with crisp border and dark text
            "flex h-11 w-full rounded-xl border-2 border-[#DED5C2] bg-white px-4 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#64748B] font-semibold transition-all focus:outline-none focus:border-[#1A3A3A] focus:ring-2 focus:ring-[#1A3A3A]/20 disabled:cursor-not-allowed disabled:opacity-50 shadow-2xs",
            icon && "pl-10",
            error && "border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]",
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-xs text-[#EF4444] font-bold">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
