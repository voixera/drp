"use client";

import { Activity, CircleStop, Radio } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LockedSurface } from "@/components/ui/locked";
import { Section } from "@/components/ui/section";
import { formatDateTime } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

export default function HistoryPage() {
  const history = useAppStore((state) => state.history);

  return (
    <Section
      eyebrow="Audit Trail"
      title="History"
      description="Timeline of every Rich Presence connection, update, start, and destroy event."
    >
      <LockedSurface>
        <Card>
          {history.length === 0 ? (
            <div className="flex min-h-56 flex-col items-center justify-center text-center">
              <Activity className="h-10 w-10 text-muted" />
              <p className="mt-3 text-sm font-medium">No history yet</p>
              <p className="mt-1 text-xs text-muted">Presence updates will appear here.</p>
            </div>
          ) : (
            <div className="space-y-1">
              {history.map((item) => {
                const Icon = item.status === "running" ? Radio : item.status === "stopped" ? CircleStop : Activity;
                return (
                  <div
                    className="flex items-center gap-4 rounded-[18px] px-3 py-3 transition hover:bg-white/[0.06]"
                    key={item.id}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-[15px] border border-white/10 bg-white/[0.06]">
                      <Icon className="h-4 w-4 text-accent" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{item.activity}</p>
                      <p className="text-xs capitalize text-muted">{item.status}</p>
                    </div>
                    <p className="text-xs text-muted">{formatDateTime(item.timestamp)}</p>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </LockedSurface>
    </Section>
  );
}
