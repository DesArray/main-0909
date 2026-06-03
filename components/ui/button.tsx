import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "ghost";
  size?: "default" | "lg" | "sm";
}

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  default: "bg-slate-950 text-white shadow-card hover:-translate-y-0.5 hover:bg-slate-800",
  secondary: "bg-white text-slate-950 shadow-card ring-1 ring-slate-200 hover:-translate-y-0.5 hover:bg-slate-50",
  ghost: "text-slate-700 hover:bg-slate-100"
};

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  default: "h-11 px-5",
  lg: "h-13 px-7 text-base",
  sm: "h-9 px-4"
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = "default", size = "default", ...props }, ref) => (
  <button
    className={cn(
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
      variants[variant],
      sizes[size],
      className
    )}
    ref={ref}
    {...props}
  />
));
Button.displayName = "Button";

export { Button };
