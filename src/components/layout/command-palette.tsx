"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { Boxes, Clock3, Gauge, ImageIcon, Radio, Search, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const commands = [
  { label: "Open Dashboard", href: "/", icon: Gauge },
  { label: "Toggle Rich Presence", href: "/presence", icon: Radio },
  { label: "Edit Activity", href: "/editor", icon: Boxes },
  { label: "Manage Assets", href: "/assets", icon: ImageIcon },
  { label: "View History", href: "/history", icon: Clock3 },
  { label: "Open Settings", href: "/settings", icon: Settings },
];

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const filtered = useMemo(
    () =>
      commands.filter((command) =>
        command.label.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                className="glass fixed left-1/2 top-24 z-50 w-[min(620px,calc(100vw-32px))] -translate-x-1/2 rounded-[26px] p-3"
                initial={{ opacity: 0, y: -14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
              >
                <Dialog.Title className="sr-only">Command Palette</Dialog.Title>
                <div className="flex items-center gap-2 rounded-[18px] border border-white/10 bg-black/25 px-3">
                  <Search className="h-4 w-4 text-muted" />
                  <Input
                    autoFocus
                    className="border-0 bg-transparent px-0 focus:ring-0"
                    placeholder="Search actions and pages"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </div>
                <div className="mt-3 space-y-1">
                  {filtered.map((command) => {
                    const Icon = command.icon;
                    return (
                      <button
                        className={cn(
                          "flex w-full items-center gap-3 rounded-[16px] px-3 py-3 text-left text-sm text-muted transition hover:bg-white/[0.08] hover:text-foreground",
                        )}
                        key={command.href}
                        onClick={() => {
                          router.push(command.href);
                          onOpenChange(false);
                        }}
                      >
                        <Icon className="h-4 w-4" />
                        {command.label}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
