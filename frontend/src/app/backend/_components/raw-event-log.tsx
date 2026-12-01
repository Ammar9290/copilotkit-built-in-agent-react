"use client";

import { useAgent } from "@copilotkit/react-core/v2";
import { useEffect, useRef, useState } from "react";

/**
 * HARNESS DEBUG PANEL — not doc code.
 *
 * Subscribes to the resolved agent with AG-UI's catch-all `onEvent` callback
 * and lists every raw protocol event the browser received, newest first, with
 * its full JSON one click away. This is the CLAUDE.md "surface raw AG-UI
 * events" panel, shared by the Backend demos.
 *
 * Each row carries `data-event-type`, and the list root carries
 * `data-testid="raw-event-log"` / `data-count`, so a recorder can wait on e.g.
 * `[data-event-type="RUN_FINISHED"]`.
 */

interface Entry {
  id: number;
  type: string;
  at: string;
  json: string;
}

const TYPE_COLOR: Record<string, string> = {
  RUN_STARTED: "text-emerald-400",
  RUN_FINISHED: "text-emerald-400",
  RUN_ERROR: "text-rose-400",
  TEXT_MESSAGE_START: "text-sky-300",
  TEXT_MESSAGE_CONTENT: "text-sky-400",
  TEXT_MESSAGE_CHUNK: "text-sky-400",
  TEXT_MESSAGE_END: "text-sky-300",
  TOOL_CALL_START: "text-violet-300",
  TOOL_CALL_ARGS: "text-violet-400",
  TOOL_CALL_END: "text-violet-300",
  TOOL_CALL_RESULT: "text-violet-200",
  STATE_SNAPSHOT: "text-amber-400",
  STATE_DELTA: "text-amber-300",
  MESSAGES_SNAPSHOT: "text-amber-200",
};

export function RawEventLog({
  agentId,
  title = "Raw AG-UI events",
}: {
  agentId?: string;
  title?: string;
}) {
  const { agent } = useAgent(agentId ? { agentId } : {});
  const [entries, setEntries] = useState<Entry[]>([]);
  const [open, setOpen] = useState<number | null>(null);
  const idRef = useRef(0);

  useEffect(() => {
    const subscription = agent.subscribe({
      onEvent({ event }) {
        const entry: Entry = {
          id: idRef.current++,
          type: String(event.type),
          at: new Date().toLocaleTimeString(),
          json: JSON.stringify(event, null, 2),
        };
        setEntries((prev) => [entry, ...prev].slice(0, 400));
      },
    });
    return () => subscription.unsubscribe();
  }, [agent]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 dark:border-slate-800">
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          {title}{" "}
          <span className="font-normal text-slate-500">
            · agent <code>{agent.agentId ?? agentId ?? "default"}</code> ·{" "}
            {entries.length} events
          </span>
        </p>
        <button
          type="button"
          onClick={() => setEntries([])}
          className="rounded-md border border-slate-300 px-2 py-0.5 text-xs dark:border-slate-600"
        >
          Clear
        </button>
      </div>
      <div
        data-testid="raw-event-log"
        data-count={entries.length}
        className="min-h-0 flex-1 overflow-y-auto bg-slate-950 p-2 font-mono text-xs"
      >
        {entries.length === 0 ? (
          <p className="p-1 text-slate-500">No events yet. Send a message.</p>
        ) : (
          <ul className="space-y-0.5">
            {entries.map((e) => (
              <li key={e.id} data-event-type={e.type}>
                <button
                  type="button"
                  onClick={() => setOpen(open === e.id ? null : e.id)}
                  className="flex w-full gap-2 text-left"
                >
                  <span className="shrink-0 text-slate-600">{e.at}</span>
                  <span className={`font-semibold ${TYPE_COLOR[e.type] ?? "text-slate-300"}`}>
                    {e.type}
                  </span>
                </button>
                {open === e.id && (
                  <pre className="mt-1 mb-2 overflow-x-auto whitespace-pre-wrap break-all rounded bg-slate-900 p-2 text-slate-300">
                    {e.json}
                  </pre>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
