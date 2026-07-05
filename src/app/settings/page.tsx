"use client";

import { LockedSurface } from "@/components/ui/locked";
import { Section } from "@/components/ui/section";
import { SettingsPanel } from "@/features/settings/components/settings-panel";

export default function SettingsPage() {
  return (
    <Section
      eyebrow="Personalization"
      title="Settings"
      description="Tune the theme, accent, blur, motion, rounded corners, notifications, autosave, and developer mode."
    >
      <LockedSurface>
        <SettingsPanel />
      </LockedSurface>
    </Section>
  );
}
