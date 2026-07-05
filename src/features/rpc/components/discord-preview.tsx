"use client";

import { motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import type { RichPresenceForm } from "@/types/rpc";

export function DiscordPreview({ presence }: { presence: RichPresenceForm }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-[22px] border border-[#353841] bg-[#1e1f22] p-4 shadow-2xl"
    >
      <div className="mb-3 flex items-center gap-2">
        <div className="h-2.5 w-2.5 rounded-full bg-success" />
        <p className="text-xs font-semibold uppercase tracking-wide text-[#b5bac1]">
          Playing a game
        </p>
      </div>
      <div className="flex gap-4">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[18px] bg-[#2b2d31]">
          <div className="absolute inset-0 animated-gradient opacity-80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Gamepad2 className="h-10 w-10 text-white" />
          </div>
          <div className="absolute bottom-1.5 right-1.5 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#1e1f22] bg-success">
            <span className="text-[10px] font-bold text-black">VX</span>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-white">
            {presence.details || "Details"}
          </p>
          <p className="mt-1 truncate text-sm text-[#dbdee1]">
            {presence.state || "State"}
          </p>
          <p className="mt-2 text-xs text-[#b5bac1]">
            Party {presence.partySize}/{presence.partyMax}
          </p>
          <div className="mt-3 flex gap-2">
            {presence.button1Label ? (
              <button className="h-8 flex-1 rounded-[8px] bg-[#5865f2] px-3 text-xs font-medium text-white">
                {presence.button1Label}
              </button>
            ) : null}
            {presence.button2Label ? (
              <button className="h-8 flex-1 rounded-[8px] bg-[#4e5058] px-3 text-xs font-medium text-white">
                {presence.button2Label}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
