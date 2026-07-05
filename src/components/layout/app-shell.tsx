"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search } from "lucide-react";
import { Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "@/components/layout/command-palette";
import { ConnectionGate } from "@/components/layout/connection-gate";
import { Sidebar } from "@/components/layout/sidebar";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";
import { useAppStore } from "@/store/app-store";

export function AppShell({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const settings = useAppStore((state) => state.settings);
  useKeyboardShortcuts(() => setPaletteOpen(true));

  return (
    <div
      style={
        {
          "--accent": hexToHsl(settings.accentColor),
          "--radius": `${settings.roundedCorners}px`,
          "--blur": `${settings.blur}px`,
        } as React.CSSProperties
      }
      className="flex h-screen overflow-hidden"
    >
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((value) => !value)}
      />
      <main className="min-w-0 flex-1 overflow-y-auto p-4 lg:pl-0">
        <div className="mx-auto max-w-[1500px]">
          <header className="mb-4 flex items-center justify-between gap-3 lg:hidden">
            <div>
              <p className="text-lg font-semibold">VX DRP Editor</p>
              <p className="text-xs text-muted">Professional Discord Rich Presence Manager</p>
            </div>
            <Button size="icon" variant="secondary" onClick={() => setPaletteOpen(true)}>
              <Menu className="h-4 w-4" />
            </Button>
          </header>
          <div className="mb-4 hidden items-center justify-between rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-xl lg:flex">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted">VX DRP Editor</p>
              <p className="text-sm text-foreground">Professional Discord Rich Presence Manager</p>
            </div>
            <Button onClick={() => setPaletteOpen(true)} variant="secondary">
              <Search className="h-4 w-4" />
              Search
              <kbd className="ml-2 rounded-md border border-white/10 bg-black/20 px-1.5 py-0.5 text-[10px] text-muted">
                Ctrl K
              </kbd>
            </Button>
          </div>
          <ConnectionGate />
          <AnimatePresence mode="wait">
            <motion.div
              key="page"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: settings.animations ? 0.24 : 0 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <Toaster richColors position="top-right" theme="dark" />
    </div>
  );
}

function hexToHsl(hex: string) {
  const sanitized = hex.replace("#", "");
  const r = Number.parseInt(sanitized.slice(0, 2), 16) / 255;
  const g = Number.parseInt(sanitized.slice(2, 4), 16) / 255;
  const b = Number.parseInt(sanitized.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}
