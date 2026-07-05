import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass rounded-[var(--radius)] p-5 transition hover:border-white/18 hover:bg-card/70",
        className,
      )}
      {...props}
    />
  );
}
