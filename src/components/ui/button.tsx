import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[14px] px-4 text-sm font-medium outline-none transition disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        primary:
          "animated-gradient text-white shadow-[0_12px_36px_hsl(var(--accent)/0.28)] hover:scale-[1.015]",
        secondary:
          "border border-white/10 bg-white/[0.07] text-foreground hover:bg-white/[0.11]",
        ghost: "text-muted hover:bg-white/[0.07] hover:text-foreground",
        danger:
          "border border-danger/30 bg-danger/15 text-danger hover:bg-danger/20",
      },
      size: {
        sm: "h-8 rounded-[12px] px-3 text-xs",
        md: "h-10",
        lg: "h-12 rounded-[16px] px-5",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "secondary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
