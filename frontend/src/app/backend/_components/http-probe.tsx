"use client";

import { useState } from "react";

/**
 * HARNESS PROBE — not doc code.
 *
 * The in-browser equivalent of the `curl` checks the Backend pages suggest:
 * each row fires one request at a runtime route and shows the status code and
 * the first part of the body. `expect` is what the doc page says should come
 * back, so a mismatch is visible at a glance.
 */

export interface Probe {
  label: string;
  method: "GET" | "POST" | "PATCH" | "DELETE";
  url: string;
  body?: unknown;
  /** Raw string body (sent as-is), for malformed-body checks. */
  rawBody?: string;
  headers?: Record<string, string>;
  /** Expected status, as the doc describes it. */
  expect?: number | string;
}

interface Result {
  status: number | "error";
  body: string;
  headers: string;
}

export function HttpProbe({ probes }: { probes: Probe[] }) {
  const [results, setResults] = useState<Record<number, Result | "pending">>({});

  async function run(i: number) {
    const p = probes[i];
    setResults((r) => ({ ...r, [i]: "pending" }));
    try {
      const res = await fetch(p.url, {
        method: p.method,
        headers: {
          ...(p.body !== undefined || p.rawBody !== undefined
            ? { "content-type": "application/json" }
            : {}),
          ...p.headers,
        },
        body: p.rawBody ?? (p.body !== undefined ? JSON.stringify(p.body) : undefined),
      });
      // SSE responses never end on their own for some routes; read a bounded prefix.
      const text = await readPrefix(res, 1500);
      const interesting = ["content-type", "x-request-id", "cache-control"]
        .map((h) => (res.headers.get(h) ? `${h}: ${res.headers.get(h)}` : null))
        .filter(Boolean)
        .join("\n");
      setResults((r) => ({ ...r, [i]: { status: res.status, body: text, headers: interesting } }));
    } catch (err) {
      setResults((r) => ({
        ...r,
        [i]: { status: "error", body: String(err), headers: "" },
      }));
    }
  }

  return (
    <div className="space-y-2" data-testid="http-probe">
      {/* Left-aligned: CopilotKit's dev Inspector launcher floats over the top-right corner. */}
      <div className="flex justify-start">
        <button
          type="button"
          onClick={() => probes.forEach((_, i) => void run(i))}
          className="rounded-md bg-[var(--accent)] px-3 py-1 text-xs font-medium text-white"
        >
          Run all
        </button>
      </div>
      {probes.map((p, i) => {
        const r = results[i];
        const done = r && r !== "pending" ? r : null;
        const match =
          done && p.expect !== undefined ? String(done.status) === String(p.expect) : undefined;
        return (
          <div
            key={`${p.method}-${p.url}-${i}`}
            data-probe={p.label}
            data-status={done ? String(done.status) : ""}
            data-expect={p.expect !== undefined ? String(p.expect) : ""}
            className="rounded-md border border-slate-200 p-2 text-xs dark:border-slate-700"
          >
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void run(i)}
                className="rounded border border-slate-300 px-2 py-0.5 dark:border-slate-600"
              >
                Send
              </button>
              <code className="font-semibold">{p.method}</code>
              <code className="break-all">{p.url}</code>
              <span className="text-slate-500">— {p.label}</span>
              {p.expect !== undefined && (
                <span className="text-slate-500">expect {p.expect}</span>
              )}
              {r === "pending" && <span className="text-slate-500">…</span>}
              {done && (
                <span
                  className={`rounded px-1.5 font-mono font-semibold ${
                    match === false
                      ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200"
                      : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                  }`}
                >
                  {done.status}
                </span>
              )}
            </div>
            {(p.body !== undefined || p.rawBody !== undefined || p.headers) && (
              <p className="mt-1 font-mono text-slate-500">
                {p.headers &&
                  Object.entries(p.headers)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join("  ")}{" "}
                {p.rawBody ?? (p.body !== undefined ? JSON.stringify(p.body) : "")}
              </p>
            )}
            {done && (
              <pre className="mt-1 max-h-48 overflow-auto whitespace-pre-wrap break-all rounded bg-slate-950 p-2 text-slate-300">
                {done.headers ? `${done.headers}\n\n` : ""}
                {done.body || "(empty body)"}
              </pre>
            )}
          </div>
        );
      })}
    </div>
  );
}

async function readPrefix(res: Response, max: number): Promise<string> {
  if (!res.body) return "";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let out = "";
  const deadline = Date.now() + 4000;
  while (out.length < max && Date.now() < deadline) {
    const chunk = await Promise.race([
      reader.read(),
      new Promise<{ done: true; value: undefined }>((resolve) =>
        setTimeout(() => resolve({ done: true, value: undefined }), Math.max(0, deadline - Date.now())),
      ),
    ]);
    if (chunk.done) break;
    out += decoder.decode(chunk.value, { stream: true });
  }
  void reader.cancel().catch(() => {});
  return out.length > max ? `${out.slice(0, max)}…` : out;
}
