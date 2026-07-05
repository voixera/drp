export type ConnectionStatus = "connected" | "disconnected";
export type PresenceStatus = "idle" | "running" | "stopped";

export interface RichPresenceForm {
  details: string;
  state: string;
  largeImageKey: string;
  largeImageTooltip: string;
  smallImageKey: string;
  smallImageTooltip: string;
  startTimestamp: string;
  endTimestamp: string;
  partySize: number;
  partyMax: number;
  joinSecret: string;
  spectateSecret: string;
  matchSecret: string;
  button1Label: string;
  button1Url: string;
  button2Label: string;
  button2Url: string;
}

export interface RpcPreferences {
  autoReconnect: boolean;
  autoStart: boolean;
  startWithWindows: boolean;
  minimizeToTray: boolean;
  updateInterval: number;
}

export interface AssetItem {
  id: string;
  name: string;
  size: number;
  url: string;
  createdAt: string;
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  status: PresenceStatus;
  activity: string;
}

export interface AppearanceSettings {
  theme: "dark" | "system";
  accentColor: string;
  blur: number;
  animations: boolean;
  roundedCorners: number;
  notifications: boolean;
  autoSave: boolean;
  developerMode: boolean;
}
