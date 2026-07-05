"use client";

import type { ReactNode } from "react";
import { LockKeyhole } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

export function LockedSurface({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const locked = useAppStore((state) => state.connectionStatus !== "connected");

  return (
    <div className={cn("relative", className)}>
      <div className={cn(locked && "pointer-events-none select-none opacity-45 blur-[0.5px]")}>
        {children}
      </div>
      {locked ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-[var(--radius)] border border-white/10 bg-black/25 backdrop-blur-[2px]">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-4 py-2 text-sm text-muted">
            <LockKeyhole className="h-4 w-4 text-warning" />
            Save Application ID to unlock
          </div>
        </div>
      ) : null}
    </div>
  );
}
