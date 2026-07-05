"use client";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/store/app-store";

const switches = [
  ["animations", "Animations"],
  ["notifications", "Notifications"],
  ["autoSave", "Auto Save"],
  ["developerMode", "Developer Mode"],
] as const;

export function SettingsPanel() {
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Card className="space-y-4">
        <div>
          <Label htmlFor="accent">Accent Color</Label>
          <div className="mt-2 flex gap-3">
            <Input
              id="accent"
              type="color"
              value={settings.accentColor}
              onChange={(event) => updateSettings({ accentColor: event.target.value })}
              className="h-12 w-20 p-1"
            />
            <Input
              value={settings.accentColor}
              onChange={(event) => updateSettings({ accentColor: event.target.value })}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="blur">Blur</Label>
          <Input
            id="blur"
            max={36}
            min={0}
            type="range"
            value={settings.blur}
            onChange={(event) => updateSettings({ blur: Number(event.target.value) })}
          />
        </div>
        <div>
          <Label htmlFor="radius">Rounded Corners</Label>
          <Input
            id="radius"
            max={32}
            min={12}
            type="range"
            value={settings.roundedCorners}
            onChange={(event) =>
              updateSettings({ roundedCorners: Number(event.target.value) })
            }
          />
        </div>
      </Card>
      <Card className="space-y-4">
        <div>
          <Label>Theme</Label>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["dark", "system"] as const).map((theme) => (
              <button
                className={`h-12 rounded-[16px] border text-sm capitalize transition ${
                  settings.theme === theme
                    ? "border-accent bg-accent/15 text-foreground"
                    : "border-white/10 bg-white/[0.04] text-muted hover:text-foreground"
                }`}
                key={theme}
                onClick={() => updateSettings({ theme })}
              >
                {theme}
              </button>
            ))}
          </div>
        </div>
        {switches.map(([key, label]) => (
          <div className="flex items-center justify-between gap-4" key={key}>
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-muted">Workspace behavior</p>
            </div>
            <Switch
              checked={settings[key]}
              onCheckedChange={(checked) => updateSettings({ [key]: checked })}
            />
          </div>
        ))}
      </Card>
    </div>
  );
}
