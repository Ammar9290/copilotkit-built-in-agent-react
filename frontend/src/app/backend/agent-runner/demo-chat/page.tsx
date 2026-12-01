"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { useEffect, useState, useSyncExternalStore } from "react";

import { HttpProbe } from "@/app/backend/_components/http-probe";
import { DemoFrame } from "@/components/demo-frame";

/**
 * AgentRunner and persistence: a chat on a runtime whose runner is the page's
 * `MyRunner extends InMemoryAgentRunner`, beside a live read-back of every
 * run()/connect() call the subclass saw.
 *
 * HARNESS: the thread id is pinned (kept in localStorage) so a page reload
 * re-attaches to the same thread. That is the scenario `connect()` exists for
 * — the in-memory runner replays the thread's history, so the transcript comes
 * back after a reload, and is gone after the dev server restarts.
 */
const RUNTIME = "/api/copilotkit-agent-runner";
const KEY = "backend:agent-runner:thread";

interface RunnerCall {
  method: "run" | "connect";
  threadId: string;
  messages?: number;
  at: string;
}

function newThreadId() {
  return `runner-demo-${crypto.randomUUID().slice(0, 8)}`;
}

// A tiny external store for the pinned thread id: localStorage when it is
// available, memory otherwise. Null on the server so hydration matches.
let memoryThreadId: string | null = null;
const listeners = new Set<() => void>();

function readThreadId(): string {
  if (memoryThreadId) return memoryThreadId;
  let id: string | null = null;
  try {
    id = localStorage.getItem(KEY);
  } catch {}
  if (!id) {
    id = newThreadId();
    try {
      localStorage.setItem(KEY, id);
    } catch {}
  }
  memoryThreadId = id;
  return id;
}

function writeThreadId(id: string) {
  memoryThreadId = id;
  try {
    localStorage.setItem(KEY, id);
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export default function Page() {
  const threadId = useSyncExternalStore(subscribe, readThreadId, () => null);
  const [calls, setCalls] = useState<RunnerCall[]>([]);

  useEffect(() => {
    let alive = true;
    const tick = async () => {
      try {
        const res = await fetch("/api/backend-runner-log", { cache: "no-store" });
        const data = (await res.json()) as { calls: RunnerCall[] };
        if (alive) setCalls(data.calls);
      } catch {}
    };
    void tick();
    const t = setInterval(tick, 1500);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  function startNewThread() {
    writeThreadId(newThreadId());
  }

  return (
    <DemoFrame parentPath="/backend/agent-runner" subtitle={`${RUNTIME} · MyRunner · thread ${threadId ?? "…"}`}>
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">
        <div className="min-h-0 border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
          {threadId && (
            <CopilotKit runtimeUrl={RUNTIME}>
              <CopilotChat
                key={threadId}
                threadId={threadId}
                labels={{
                  welcomeMessageText:
                    "Send a message, then reload the page: connect() replays this thread.",
                }}
              />
            </CopilotKit>
          )}
        </div>
        <div className="flex min-h-0 flex-col">
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 dark:border-slate-800">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              MyRunner calls (newest first) · current thread{" "}
              <code data-testid="runner-thread">{threadId}</code>
            </p>
            <button
              type="button"
              onClick={startNewThread}
              className="rounded-md border border-slate-300 px-2 py-0.5 text-xs dark:border-slate-600"
            >
              New thread
            </button>
          </div>
          <ul data-testid="runner-log" data-count={calls.length} className="min-h-0 flex-1 overflow-y-auto bg-slate-950 p-2 font-mono text-xs">
            {calls.length === 0 && <li className="text-slate-500">No calls yet.</li>}
            {calls.map((c, i) => (
              <li
                key={`${c.at}-${i}`}
                data-method={c.method}
                className={c.threadId === threadId ? "text-slate-200" : "text-slate-600"}
              >
                <span className="text-slate-500">{c.at.slice(11, 19)}</span>{" "}
                <span className={c.method === "run" ? "text-emerald-400" : "text-sky-400"}>
                  {c.method}()
                </span>{" "}
                {c.threadId}
                {c.messages !== undefined && ` · ${c.messages} input message(s)`}
              </li>
            ))}
          </ul>
          <div className="shrink-0 border-t border-slate-200 p-3 dark:border-slate-800">
            <HttpProbe
              probes={[
                { label: "thread list, no identifyUser", method: "GET", url: `${RUNTIME}/threads`, expect: 403 },
                ...(threadId
                  ? [
                      {
                        label: "this thread's messages (a thread id works as a key)",
                        method: "GET" as const,
                        url: `${RUNTIME}/threads/${threadId}/messages`,
                        expect: 200,
                      },
                    ]
                  : []),
              ]}
            />
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
