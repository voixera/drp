"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  Clock3,
  Gauge,
  ImageIcon,
  PanelLeft,
  Radio,
  Settings,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: Gauge },
  { href: "/presence", label: "Rich Presence", icon: Radio },
  { href: "/editor", label: "Editor", icon: Boxes },
  { href: "/assets", label: "Assets", icon: ImageIcon },
  { href: "/history", label: "History", icon: Clock3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: collapsed ? 92 : 286 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="glass relative m-4 hidden h-[calc(100vh-32px)] shrink-0 flex-col rounded-[28px] p-3 lg:flex"
    >
      <div className="flex items-center gap-3 px-2 py-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-[18px] animated-gradient shadow-[var(--shadow-glow)]">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        {!collapsed ? (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">VX DRP Editor</p>
            <p className="truncate text-xs text-muted">Professional RPC Manager</p>
          </div>
        ) : null}
      </div>

      <nav className="mt-5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              href={item.href}
              key={item.href}
              className={cn(
                "group flex h-12 items-center gap-3 rounded-[18px] px-3 text-sm font-medium text-muted transition hover:bg-white/[0.07] hover:text-foreground",
                active && "bg-white/[0.1] text-foreground shadow-inner",
                collapsed && "justify-center",
              )}
              title={item.label}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed ? <span>{item.label}</span> : null}
              {active && !collapsed ? (
                <span className="ml-auto h-2 w-2 rounded-full bg-accent shadow-[0_0_18px_hsl(var(--accent))]" />
              ) : null}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[22px] border border-white/10 bg-black/20 p-3">
        {!collapsed ? (
          <>
            <p className="text-sm font-medium">Desktop Mode</p>
            <p className="mt-1 text-xs leading-5 text-muted">
              Glass shell, command routing, and Discord-style presence controls.
            </p>
          </>
        ) : null}
        <Button
          aria-label="Toggle sidebar"
          className="mt-3 w-full"
          onClick={onToggle}
          size={collapsed ? "icon" : "sm"}
          variant="ghost"
        >
          <PanelLeft className="h-4 w-4" />
          {!collapsed ? "Resize" : null}
        </Button>
      </div>
    </motion.aside>
  );
}
