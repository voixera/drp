"use client";

import { Activity, BadgeCheck, Clock, Cpu, Radio, Timer, Wifi, WifiOff } from "lucide-react";
import { LockedSurface } from "@/components/ui/locked";
import { Section } from "@/components/ui/section";
import { StatusCard } from "@/features/rpc/components/status-card";
import { formatDateTime, formatDuration } from "@/lib/utils";
import { useUptime } from "@/hooks/use-uptime";
import { useAppStore } from "@/store/app-store";

export default function DashboardPage() {
  const {
    applicationId,
    connectionStatus,
    presenceStatus,
    rpcVersion,
    runtimeStartedAt,
    lastUpdate,
  } = useAppStore();
  const uptime = useUptime(runtimeStartedAt);
  const connected = connectionStatus === "connected";

  return (
    <Section
      eyebrow="Control Room"
      title="Dashboard"
      description="A polished command center for monitoring Discord RPC health, runtime, and activity state."
    >
      <LockedSurface>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatusCard
            title="Discord Status"
            value={connected ? "Connected" : "Disconnected"}
            icon={connected ? Wifi : WifiOff}
            tone={connected ? "success" : "danger"}
          />
          <StatusCard
            title="Application ID"
            value={applicationId || "Not configured"}
            icon={BadgeCheck}
            tone={connected ? "success" : "warning"}
          />
          <StatusCard
            title="Rich Presence"
            value={presenceStatus}
            icon={Radio}
            tone={presenceStatus === "running" ? "success" : "warning"}
          />
          <StatusCard title="Last Update" value={formatDateTime(lastUpdate)} icon={Clock} />
          <StatusCard title="RPC Version" value={rpcVersion} icon={Cpu} />
          <StatusCard title="Runtime" value={runtimeStartedAt ? "Active" : "Idle"} icon={Activity} />
          <StatusCard title="Uptime" value={formatDuration(uptime)} icon={Timer} />
        </div>
      </LockedSurface>
    </Section>
  );
}
