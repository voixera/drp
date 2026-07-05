"use client";

import { useState } from "react";
import { BadgeCheck, LockKeyhole, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/store/app-store";

export function ConnectionGate() {
  const applicationId = useAppStore((state) => state.applicationId);
  const status = useAppStore((state) => state.connectionStatus);
  const saveApplicationId = useAppStore((state) => state.saveApplicationId);
  const disconnect = useAppStore((state) => state.disconnect);
  const [value, setValue] = useState(applicationId);
  const connected = status === "connected";

  return (
    <Card className="mb-5 flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] border border-white/10 bg-white/[0.06]">
          {connected ? (
            <BadgeCheck className="h-5 w-5 text-success" />
          ) : (
            <LockKeyhole className="h-5 w-5 text-warning" />
          )}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {connected ? "Connected Successfully" : "Discord Application ID Required"}
          </p>
          <p className="truncate text-xs text-muted">
            {connected
              ? `Application ${applicationId} is controlling the workspace.`
              : "Editor controls stay disabled until a valid 17-20 digit ID is saved."}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-col gap-2 md:w-[430px] md:flex-row">
        <Input
          inputMode="numeric"
          placeholder="Discord Application ID"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <Button onClick={() => saveApplicationId(value)} variant="primary">
          Save
        </Button>
        {connected ? (
          <Button aria-label="Disconnect" onClick={disconnect} size="icon" variant="ghost">
            <Unplug className="h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </Card>
  );
}
