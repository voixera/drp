import type { RichPresenceForm } from "@/types/rpc";

export class RpcService {
  private connected = false;

  connect(applicationId: string) {
    this.connected = true;
    return {
      applicationId,
      version: "Discord RPC 10.0",
      connectedAt: new Date().toISOString(),
    };
  }

  start(payload: RichPresenceForm) {
    if (!this.connected) {
      throw new Error("Discord Application ID is required");
    }

    return {
      activity: payload.details || "Rich Presence active",
      updatedAt: new Date().toISOString(),
    };
  }

  destroy() {
    return {
      stoppedAt: new Date().toISOString(),
    };
  }
}

export const rpcService = new RpcService();
