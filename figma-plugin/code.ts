/// <reference types="@figma/plugin-typings" />

const STORAGE_TOKEN = "lettuce_token";
const STORAGE_API = "lettuce_api";
const DEFAULT_API = "http://localhost:3000";

type SyncPayload = {
  fileKey: string;
  fileName: string;
  layers: number;
};

let pendingLayers = 0;
let syncTimer: ReturnType<typeof setTimeout> | null = null;
let syncing = false;

figma.showUI(__html__, { width: 320, height: 420, themeColors: true });

figma.ui.onmessage = async (msg: { type: string; token?: string; apiUrl?: string }) => {
  if (msg.type === "save-settings") {
    if (msg.token) await figma.clientStorage.setAsync(STORAGE_TOKEN, msg.token.trim());
    if (msg.apiUrl) await figma.clientStorage.setAsync(STORAGE_API, msg.apiUrl.trim());
    figma.ui.postMessage({ type: "settings-saved" });
    return;
  }

  if (msg.type === "sync-now") {
    await flushSync(true);
    return;
  }

  if (msg.type === "pin-file") {
    await pinCurrentFile();
    return;
  }

  if (msg.type === "init") {
    const [token, apiUrl] = await Promise.all([
      figma.clientStorage.getAsync(STORAGE_TOKEN),
      figma.clientStorage.getAsync(STORAGE_API),
    ]);
    figma.ui.postMessage({
      type: "init",
      token: token || "",
      apiUrl: apiUrl || DEFAULT_API,
      fileName: figma.root.name,
      fileKey: figma.fileKey,
    });
  }
};

figma.on("documentchange", (event) => {
  let created = 0;
  for (const change of event.documentChanges) {
    if (change.type === "CREATE") created++;
  }
  if (created > 0) {
    pendingLayers += created;
    scheduleSync();
  }
});

function scheduleSync() {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    flushSync(false);
  }, 2500);
}

async function flushSync(force: boolean) {
  if (syncing || pendingLayers <= 0) {
    if (force && pendingLayers <= 0) {
      figma.ui.postMessage({ type: "sync-idle", message: "No new layers to sync." });
    }
    return;
  }

  const token = (await figma.clientStorage.getAsync(STORAGE_TOKEN)) as string | undefined;
  const apiUrl =
    ((await figma.clientStorage.getAsync(STORAGE_API)) as string | undefined) || DEFAULT_API;

  if (!token) {
    figma.ui.postMessage({
      type: "sync-error",
      message: "Add your sync token in the plugin settings first.",
    });
    return;
  }

  const payload: SyncPayload = {
    fileKey: figma.fileKey,
    fileName: figma.root.name,
    layers: pendingLayers,
  };

  syncing = true;
  const layersToSend = pendingLayers;
  pendingLayers = 0;

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, "")}/api/activity`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-lettuce-token": token,
      },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      streak?: number;
      layersThisMonth?: number;
      error?: string;
    };

    if (!res.ok) {
      pendingLayers += layersToSend;
      figma.ui.postMessage({
        type: "sync-error",
        message: data.error || `Sync failed (${res.status})`,
      });
      return;
    }

    figma.ui.postMessage({
      type: "sync-ok",
      streak: data.streak ?? 0,
      layersThisMonth: data.layersThisMonth ?? 0,
      sent: layersToSend,
    });
  } catch (err) {
    pendingLayers += layersToSend;
    figma.ui.postMessage({
      type: "sync-error",
      message: err instanceof Error ? err.message : "Network error",
    });
  } finally {
    syncing = false;
  }
}

async function pinCurrentFile() {
  const token = (await figma.clientStorage.getAsync(STORAGE_TOKEN)) as string | undefined;
  const apiUrl =
    ((await figma.clientStorage.getAsync(STORAGE_API)) as string | undefined) || DEFAULT_API;

  if (!token) {
    figma.ui.postMessage({ type: "pin-error", message: "Add your sync token first." });
    return;
  }

  const selection = figma.currentPage.selection[0];
  const nodeId = selection ? selection.id.replace(":", "-") : undefined;

  try {
    const res = await fetch(`${apiUrl.replace(/\/$/, "")}/api/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-lettuce-token": token,
      },
      body: JSON.stringify({
        fileKey: figma.fileKey,
        name: figma.root.name,
        nodeId,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok) {
      figma.ui.postMessage({
        type: "pin-error",
        message: data.error || `Pin failed (${res.status})`,
      });
      return;
    }
    figma.ui.postMessage({ type: "pin-ok", name: figma.root.name });
  } catch (err) {
    figma.ui.postMessage({
      type: "pin-error",
      message: err instanceof Error ? err.message : "Network error",
    });
  }
}
