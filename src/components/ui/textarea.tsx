import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-24 w-full resize-none rounded-[14px] border border-white/10 bg-black/20 px-3 py-3 text-sm text-foreground outline-none transition placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-45 focus:border-accent/65 focus:ring-4 focus:ring-accent/10",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
