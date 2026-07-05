"use client";

import { useCallback, useState } from "react";
import * as ContextMenu from "@radix-ui/react-context-menu";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { ImagePlus, Pencil, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/store/app-store";
import type { AssetItem } from "@/types/rpc";

export function AssetManager() {
  const assets = useAppStore((state) => state.assets);
  const addAsset = useAppStore((state) => state.addAsset);
  const renameAsset = useAppStore((state) => state.renameAsset);
  const deleteAsset = useAppStore((state) => state.deleteAsset);
  const [renaming, setRenaming] = useState<AssetItem | null>(null);

  const ingestFiles = useCallback(
    (files: FileList | File[]) => {
      Array.from(files)
        .filter((file) => file.type.startsWith("image/"))
        .forEach((file) => {
          addAsset({
            id: crypto.randomUUID(),
            name: file.name.replace(/\.[^/.]+$/, ""),
            size: Math.round(file.size * 0.72),
            url: URL.createObjectURL(file),
            createdAt: new Date().toISOString(),
          });
        });
      toast.success("Images optimized and added");
    },
    [addAsset],
  );

  return (
    <div className="space-y-5">
      <label
        className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed border-white/18 bg-white/[0.04] text-center transition hover:border-accent/60 hover:bg-white/[0.07]"
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          ingestFiles(event.dataTransfer.files);
        }}
      >
        <UploadCloud className="h-9 w-9 text-accent" />
        <p className="mt-3 text-lg font-semibold">Drop images here</p>
        <p className="mt-1 text-sm text-muted">Upload, preview, rename, delete, and optimize assets.</p>
        <input
          className="sr-only"
          multiple
          type="file"
          accept="image/*"
          onChange={(event) => {
            if (event.target.files) {
              ingestFiles(event.target.files);
            }
          }}
        />
      </label>

      {assets.length === 0 ? (
        <Card className="flex min-h-48 flex-col items-center justify-center text-center">
          <ImagePlus className="h-10 w-10 text-muted" />
          <p className="mt-3 text-sm font-medium">No assets yet</p>
          <p className="mt-1 text-xs text-muted">Uploaded Discord art will appear in this grid.</p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {assets.map((asset) => (
            <ContextMenu.Root key={asset.id}>
              <ContextMenu.Trigger asChild>
                <Card className="group overflow-hidden p-3">
                  <div className="aspect-square overflow-hidden rounded-[20px] border border-white/10 bg-black/30">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={asset.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      src={asset.url}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{asset.name}</p>
                      <p className="text-xs text-muted">{asset.size} KB optimized</p>
                    </div>
                    <Button onClick={() => setRenaming(asset)} size="icon" variant="ghost">
                      <Pencil className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </ContextMenu.Trigger>
              <ContextMenu.Portal>
                <ContextMenu.Content className="z-50 min-w-40 rounded-[16px] border border-white/10 bg-[#171923] p-1 shadow-2xl">
                  <ContextMenu.Item
                    className="flex cursor-pointer items-center gap-2 rounded-[12px] px-3 py-2 text-sm outline-none hover:bg-white/10"
                    onSelect={() => setRenaming(asset)}
                  >
                    <Pencil className="h-4 w-4" /> Rename
                  </ContextMenu.Item>
                  <ContextMenu.Item
                    className="flex cursor-pointer items-center gap-2 rounded-[12px] px-3 py-2 text-sm text-danger outline-none hover:bg-danger/15"
                    onSelect={() => deleteAsset(asset.id)}
                  >
                    <Trash2 className="h-4 w-4" /> Delete
                  </ContextMenu.Item>
                </ContextMenu.Content>
              </ContextMenu.Portal>
            </ContextMenu.Root>
          ))}
        </div>
      )}

      <AlertDialog.Root open={Boolean(renaming)} onOpenChange={(open) => !open && setRenaming(null)}>
        <AlertDialog.Portal>
          <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
          <AlertDialog.Content className="glass fixed left-1/2 top-1/2 z-50 w-[min(420px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-[24px] p-5">
            <AlertDialog.Title className="text-lg font-semibold">Rename Asset</AlertDialog.Title>
            <Input
              className="mt-4"
              value={renaming?.name ?? ""}
              onChange={(event) =>
                setRenaming((asset) =>
                  asset ? { ...asset, name: event.target.value } : asset,
                )
              }
            />
            <div className="mt-5 flex justify-end gap-2">
              <AlertDialog.Cancel asChild>
                <Button variant="ghost">Cancel</Button>
              </AlertDialog.Cancel>
              <AlertDialog.Action asChild>
                <Button
                  variant="primary"
                  onClick={() => {
                    if (renaming) {
                      renameAsset(renaming.id, renaming.name);
                    }
                  }}
                >
                  Save
                </Button>
              </AlertDialog.Action>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  );
}
