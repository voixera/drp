"use client";

import { LockedSurface } from "@/components/ui/locked";
import { Section } from "@/components/ui/section";
import { EditorForm } from "@/features/rpc/components/editor-form";

export default function EditorPage() {
  return (
    <Section
      eyebrow="Composer"
      title="Editor"
      description="A professional Discord Rich Presence editor with typed validation and a live activity-card preview."
    >
      <LockedSurface>
        <EditorForm />
      </LockedSurface>
    </Section>
  );
}
