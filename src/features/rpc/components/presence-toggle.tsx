"use client";

import { motion } from "framer-motion";
import { Power, Radio, SignalHigh } from "lucide-react";
import { useAppStore } from "@/store/app-store";

export function PresenceToggle() {
  const running = useAppStore((state) => state.presenceStatus === "running");
  const startPresence = useAppStore((state) => state.startPresence);
  const stopPresence = useAppStore((state) => state.stopPresence);

  return (
    <button
      aria-pressed={running}
      className="group relative flex min-h-64 w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#15171d] p-5 text-left shadow-[0_28px_90px_rgb(0_0_0/0.42)] outline-none transition hover:border-white/18 focus-visible:ring-4 focus-visible:ring-accent/20"
      onClick={() => (running ? stopPresence() : startPresence())}
    >
      <motion.div
        animate={{ opacity: running ? 0.26 : 0.08 }}
        className="absolute inset-x-8 top-0 h-28 rounded-full bg-[#5865f2] blur-3xl"
      />
      <div className="relative flex w-full flex-col justify-between gap-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs font-medium text-muted">
              <Radio className="h-3.5 w-3.5" />
              RPC Engine
            </div>
            <p className="text-3xl font-semibold tracking-tight">
              {running ? "Presence is live" : "Presence is offline"}
            </p>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted">
              {running
                ? "Discord is receiving your activity updates from VX DRP Editor."
                : "Start the local Rich Presence session when your activity is ready."}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-2">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                running ? "bg-success shadow-[0_0_16px_hsl(var(--success))]" : "bg-muted"
              }`}
            />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              {running ? "Online" : "Offline"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div
            className={`relative h-20 w-full max-w-[360px] rounded-full border p-2 transition ${
              running
                ? "border-[#23a55a]/45 bg-[#102219] shadow-[0_0_0_1px_rgb(35_165_90/0.12),0_22px_60px_rgb(35_165_90/0.18)]"
                : "border-white/10 bg-[#0f1117]"
            }`}
          >
            <div className="absolute inset-y-3 left-6 flex items-center gap-2 text-sm font-medium text-muted">
              OFF
            </div>
            <div className="absolute inset-y-3 right-6 flex items-center gap-2 text-sm font-medium text-muted">
              ON
            </div>
            <motion.div
              animate={{ left: running ? "calc(100% - 72px)" : "8px" }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className={`absolute top-2 z-10 flex h-16 w-16 items-center justify-center rounded-full border text-white shadow-2xl transition ${
                running
                  ? "border-[#49d17d]/50 bg-[#23a55a]"
                  : "border-white/12 bg-[#2b2d31]"
              }`}
            >
              <Power className="h-7 w-7" />
            </motion.div>
          </div>

          <div className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-black/20 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#5865f2]/18 text-[#8ea1ff]">
              <SignalHigh className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium">{running ? "Streaming updates" : "Ready to start"}</p>
              <p className="text-xs text-muted">{running ? "Destroy RPC to stop" : "Click switch to connect"}</p>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
