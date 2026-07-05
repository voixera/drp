"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { applicationIdSchema } from "@/lib/validators";
import { rpcService } from "@/services/rpc-service";
import type {
  AppearanceSettings,
  AssetItem,
  ConnectionStatus,
  HistoryItem,
  PresenceStatus,
  RichPresenceForm,
  RpcPreferences,
} from "@/types/rpc";

const defaultPresence: RichPresenceForm = {
  details: "Building VX DRP Editor",
  state: "Designing a premium Discord presence",
  largeImageKey: "vx_editor",
  largeImageTooltip: "VX DRP Editor",
  smallImageKey: "verified",
  smallImageTooltip: "Connected",
  startTimestamp: "",
  endTimestamp: "",
  partySize: 1,
  partyMax: 5,
  joinSecret: "",
  spectateSecret: "",
  matchSecret: "",
  button1Label: "Open Project",
  button1Url: "https://discord.com/developers/applications",
  button2Label: "Documentation",
  button2Url: "https://discord.com/developers/docs/rich-presence/how-to",
};

interface AppState {
  applicationId: string;
  connectionStatus: ConnectionStatus;
  presenceStatus: PresenceStatus;
  rpcVersion: string;
  runtimeStartedAt: string | null;
  lastUpdate: string | null;
  presence: RichPresenceForm;
  preferences: RpcPreferences;
  settings: AppearanceSettings;
  assets: AssetItem[];
  history: HistoryItem[];
  saveApplicationId: (value: string) => boolean;
  disconnect: () => void;
  startPresence: () => void;
  stopPresence: () => void;
  updatePresence: (presence: RichPresenceForm) => void;
  updatePreferences: (preferences: Partial<RpcPreferences>) => void;
  updateSettings: (settings: Partial<AppearanceSettings>) => void;
  addAsset: (asset: AssetItem) => void;
  renameAsset: (id: string, name: string) => void;
  deleteAsset: (id: string) => void;
}

const addHistoryItem = (
  history: HistoryItem[],
  status: PresenceStatus,
  activity: string,
) => [
  {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    status,
    activity,
  },
  ...history,
].slice(0, 30);

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      applicationId: "",
      connectionStatus: "disconnected",
      presenceStatus: "idle",
      rpcVersion: "Discord RPC 10.0",
      runtimeStartedAt: null,
      lastUpdate: null,
      presence: defaultPresence,
      preferences: {
        autoReconnect: true,
        autoStart: false,
        startWithWindows: false,
        minimizeToTray: true,
        updateInterval: 15,
      },
      settings: {
        theme: "dark",
        accentColor: "#5865f2",
        blur: 22,
        animations: true,
        roundedCorners: 24,
        notifications: true,
        autoSave: true,
        developerMode: false,
      },
      assets: [],
      history: [],
      saveApplicationId: (value) => {
        const result = applicationIdSchema.safeParse(value);

        if (!result.success) {
          toast.error(result.error.issues[0]?.message ?? "Invalid Application ID");
          return false;
        }

        const connection = rpcService.connect(result.data);
        set((state) => ({
          applicationId: connection.applicationId,
          connectionStatus: "connected",
          rpcVersion: connection.version,
          runtimeStartedAt: connection.connectedAt,
          lastUpdate: connection.connectedAt,
          history: addHistoryItem(
            state.history,
            "idle",
            "Connected Successfully",
          ),
        }));
        toast.success("Connected Successfully");
        return true;
      },
      disconnect: () =>
        set((state) => ({
          connectionStatus: "disconnected",
          presenceStatus: "stopped",
          runtimeStartedAt: null,
          history: addHistoryItem(state.history, "stopped", "Disconnected"),
        })),
      startPresence: () => {
        const state = get();
        const response = rpcService.start(state.presence);
        set((current) => ({
          presenceStatus: "running",
          lastUpdate: response.updatedAt,
          runtimeStartedAt: current.runtimeStartedAt ?? response.updatedAt,
          history: addHistoryItem(current.history, "running", response.activity),
        }));
        toast.success("Rich Presence started");
      },
      stopPresence: () => {
        const response = rpcService.destroy();
        set((state) => ({
          presenceStatus: "stopped",
          lastUpdate: response.stoppedAt,
          history: addHistoryItem(
            state.history,
            "stopped",
            "Rich Presence stopped",
          ),
        }));
        toast.info("Rich Presence destroyed");
      },
      updatePresence: (presence) =>
        set((state) => ({
          presence,
          lastUpdate: new Date().toISOString(),
          history: addHistoryItem(
            state.history,
            state.presenceStatus,
            presence.details || "Presence updated",
          ),
        })),
      updatePreferences: (preferences) =>
        set((state) => ({
          preferences: { ...state.preferences, ...preferences },
        })),
      updateSettings: (settings) =>
        set((state) => ({
          settings: { ...state.settings, ...settings },
        })),
      addAsset: (asset) =>
        set((state) => ({
          assets: [asset, ...state.assets],
        })),
      renameAsset: (id, name) =>
        set((state) => ({
          assets: state.assets.map((asset) =>
            asset.id === id ? { ...asset, name } : asset,
          ),
        })),
      deleteAsset: (id) =>
        set((state) => ({
          assets: state.assets.filter((asset) => asset.id !== id),
        })),
    }),
    {
      name: "vx-drp-editor",
      partialize: (state) => ({
        applicationId: state.applicationId,
        connectionStatus: state.connectionStatus,
        presenceStatus: state.presenceStatus,
        rpcVersion: state.rpcVersion,
        runtimeStartedAt: state.runtimeStartedAt,
        lastUpdate: state.lastUpdate,
        presence: state.presence,
        preferences: state.preferences,
        settings: state.settings,
        assets: state.assets,
        history: state.history,
      }),
    },
  ),
);
