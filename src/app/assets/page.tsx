"use client";

import { LockedSurface } from "@/components/ui/locked";
import { Section } from "@/components/ui/section";
import { AssetManager } from "@/features/assets/components/asset-manager";

export default function AssetsPage() {
  return (
    <Section
      eyebrow="Library"
      title="Assets"
      description="Drag and drop Discord activity art, preview optimized images, and manage asset names."
    >
      <LockedSurface>
        <AssetManager />
      </LockedSurface>
    </Section>
  );
}
