"use client";

import { Card } from "@/components/ui/card";
import { LockedSurface } from "@/components/ui/locked";
import { Section } from "@/components/ui/section";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { PresenceToggle } from "@/features/rpc/components/presence-toggle";
import { useAppStore } from "@/store/app-store";

const toggles = [
  ["autoReconnect", "Auto Reconnect"],
  ["autoStart", "Auto Start"],
  ["startWithWindows", "Start with Windows"],
  ["minimizeToTray", "Minimize to Tray"],
] as const;

export default function PresencePage() {
  const preferences = useAppStore((state) => state.preferences);
  const updatePreferences = useAppStore((state) => state.updatePreferences);

  return (
    <Section
      eyebrow="RPC Engine"
      title="Rich Presence"
      description="Start, destroy, and tune the behavior of the local Discord Rich Presence lifecycle."
    >
      <LockedSurface>
        <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
          <PresenceToggle />
          <Card className="space-y-4">
            {toggles.map(([key, label]) => (
              <div className="flex items-center justify-between gap-4" key={key}>
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted">Desktop preference</p>
                </div>
                <Switch
                  checked={preferences[key]}
                  onCheckedChange={(checked) => updatePreferences({ [key]: checked })}
                />
              </div>
            ))}
            <div className="pt-2">
              <Label htmlFor="interval">Update Interval</Label>
              <Input
                id="interval"
                min={5}
                type="number"
                value={preferences.updateInterval}
                onChange={(event) =>
                  updatePreferences({ updateInterval: Number(event.target.value) })
                }
              />
            </div>
          </Card>
        </div>
      </LockedSurface>
    </Section>
  );
}
