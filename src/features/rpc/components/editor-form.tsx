"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DiscordPreview } from "@/features/rpc/components/discord-preview";
import { richPresenceSchema } from "@/lib/validators";
import { useAppStore } from "@/store/app-store";
import type { RichPresenceForm } from "@/types/rpc";

const textFields: Array<[keyof RichPresenceForm, string, "input" | "textarea"]> = [
  ["details", "Details", "textarea"],
  ["state", "State", "textarea"],
  ["largeImageKey", "Large Image Key", "input"],
  ["largeImageTooltip", "Large Image Tooltip", "input"],
  ["smallImageKey", "Small Image Key", "input"],
  ["smallImageTooltip", "Small Image Tooltip", "input"],
  ["startTimestamp", "Start Timestamp", "input"],
  ["endTimestamp", "End Timestamp", "input"],
  ["joinSecret", "Join Secret", "input"],
  ["spectateSecret", "Spectate Secret", "input"],
  ["matchSecret", "Match Secret", "input"],
  ["button1Label", "Button 1 Label", "input"],
  ["button1Url", "Button 1 URL", "input"],
  ["button2Label", "Button 2 Label", "input"],
  ["button2Url", "Button 2 URL", "input"],
];

export function EditorForm() {
  const presence = useAppStore((state) => state.presence);
  const updatePresence = useAppStore((state) => state.updatePresence);
  const form = useForm<RichPresenceForm>({
    resolver: zodResolver(richPresenceSchema),
    defaultValues: presence,
    mode: "onChange",
  });
  const watched = form.watch();

  const onSubmit = (values: RichPresenceForm) => {
    updatePresence(values);
    toast.success("Rich Presence updated");
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5 xl:grid-cols-[1fr_420px]">
      <Card>
        <div className="grid gap-4 md:grid-cols-2">
          {textFields.map(([name, label, type]) => (
            <div className={type === "textarea" ? "md:col-span-2" : ""} key={name}>
              <Label htmlFor={name}>{label}</Label>
              {type === "textarea" ? (
                <Textarea id={name} {...form.register(name)} />
              ) : (
                <Input id={name} {...form.register(name)} />
              )}
              {form.formState.errors[name]?.message ? (
                <p className="mt-1 text-xs text-danger">
                  {String(form.formState.errors[name]?.message)}
                </p>
              ) : null}
            </div>
          ))}
          <div>
            <Label htmlFor="partySize">Party Size</Label>
            <Input
              id="partySize"
              type="number"
              {...form.register("partySize", { valueAsNumber: true })}
            />
          </div>
          <div>
            <Label htmlFor="partyMax">Party Max</Label>
            <Input
              id="partyMax"
              type="number"
              {...form.register("partyMax", { valueAsNumber: true })}
            />
          </div>
        </div>
        <div className="mt-5 flex justify-end">
          <Button type="submit" variant="primary">
            <Save className="h-4 w-4" />
            Save Activity
          </Button>
        </div>
      </Card>
      <div className="space-y-4">
        <Card>
          <p className="mb-4 text-sm font-semibold">Live Preview</p>
          <DiscordPreview presence={watched} />
        </Card>
      </div>
    </form>
  );
}
