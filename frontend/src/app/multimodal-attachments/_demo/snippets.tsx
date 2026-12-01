"use client";

/**
 * The Multimodal Attachments page's samples, as published. The page embeds no
 * showcase demo; every sample targets `agentId="my-agent"`, which the harness
 * registers on the shared runtime (copilotkit/groups/chat.ts) as a plain
 * classic BuiltInAgent on the Quickstart model.
 *
 * Samples that never name an `agentId` (Configuration, Base64 upload, error
 * handling) get `agentId="my-agent"` added so they reach the same agent.
 * `toast` is a stand-in: the page calls `toast.error(...)` without defining it.
 */

import { CopilotChat } from "@copilotkit/react-core/v2";

// ── STAND-IN ────────────────────────────────────────────────────────────────
export type ToastEntry = { message: string; at: string };
const toastListeners = new Set<(t: ToastEntry) => void>();
export const toast = {
  error(message: string) {
    const entry = { message, at: new Date().toLocaleTimeString() };
    toastListeners.forEach((l) => l(entry));
  },
  subscribe(listener: (t: ToastEntry) => void) {
    toastListeners.add(listener);
    return () => {
      toastListeners.delete(listener);
    };
  },
};
// ────────────────────────────────────────────────────────────────────────────

export function QuickStart() {
  return (
    //#region quick-start
    <CopilotChat
      agentId="my-agent"
      attachments={{ enabled: true }} // [!code highlight]
    />
    //#endregion
  );
}

export function Configured() {
  return (
    //#region configuration
    <CopilotChat
      agentId="my-agent"
      attachments={{
        enabled: true,
        // Omit `accept` to allow all file types (default: "*/*").
        // Restrict with a MIME filter if needed:
        accept: "image/*,audio/*,video/*,application/pdf",
        maxSize: 10 * 1024 * 1024,      // 10MB limit (default: 20MB)
      }}
    />
    //#endregion
  );
}

export function Base64Upload() {
  return (
    //#region base64-upload
    <CopilotChat
      agentId="my-agent"
      attachments={{
        enabled: true,
        onUpload: async (file) => {
          const dataUrl = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(file);
          });
          const base64 = dataUrl.split(",")[1];
          return {
            type: "data",
            value: base64,
            mimeType: file.type,
          };
        },
      }}
    />
    //#endregion
  );
}

export function UploadErrors() {
  return (
    //#region upload-errors
    <CopilotChat
      agentId="my-agent"
      attachments={{
        enabled: true,
        accept: "image/*",
        maxSize: 5 * 1024 * 1024, // 5MB
        onUploadFailed: (error) => {
          // error.reason: "file-too-large" | "invalid-type" | "upload-failed"
          // error.file: the original File object
          // error.message: human-readable description
          toast.error(error.message);
        },
      }}
      onError={(event) => {
        console.error(`[${event.code}]`, event.error.message);
      }}
    />
    //#endregion
  );
}
