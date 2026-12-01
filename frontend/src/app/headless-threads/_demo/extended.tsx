"use client";

import { CopilotChat, useThreads } from "@copilotkit/react-core/v2";
import { useState } from "react";

import { ThreadAgentStrip } from "./thread-agent";

/**
 * Repo-authored: the published `ThreadSidebar` grown to cover every step on
 * the page — the pagination step's `limit` + "Load more" snippet (verbatim,
 * inside the region), `deleteThread` (destructured but never wired on the
 * page), `includeArchived`, and the one-agent-per-thread `useAgent` strip.
 *
 * "New conversation" is harness wiring the page does not cover:
 * `useThreads().startNewThread()` only clears the list selection, and with the
 * chat prop-controlled, clearing `threadId` to `undefined` falls back to the
 * chat's mount-time minted id. Bumping a React `key` remounts the chat so it
 * mints a fresh one.
 */
function ExtendedSidebar({
  onSelectThread,
  onNewThread,
  activeThreadId,
}: {
  onSelectThread: (threadId: string) => void;
  onNewThread: () => void;
  activeThreadId?: string;
}) {
  const [includeArchived, setIncludeArchived] = useState(false);

  const {
    threads,
    isLoading,
    error,
    renameThread,
    archiveThread,
    deleteThread,
    startNewThread,
    hasMoreThreads,
    isFetchingMoreThreads,
    fetchMoreThreads,
  } = useThreads({
    agentId: "default",
    limit: 20,
    includeArchived,
  });

  return (
    <div className="flex h-full flex-col">
      <div className="shrink-0 space-y-2 border-b border-slate-200 p-3 dark:border-slate-800">
        <button
          type="button"
          onClick={() => {
            startNewThread();
            onNewThread();
          }}
          className="w-full rounded-md bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white"
        >
          New conversation
        </button>
        <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
          <input
            type="checkbox"
            checked={includeArchived}
            onChange={(e) => setIncludeArchived(e.target.checked)}
          />
          includeArchived
        </label>
      </div>

      {error && (
        <p className="shrink-0 border-b border-rose-300 bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
          {error.message}
        </p>
      )}

      <div data-testid="thread-list" className="min-h-0 flex-1 overflow-y-auto p-2">
        {isLoading && <p className="p-2 text-sm text-slate-500">Loading...</p>}
        {!isLoading && threads.length === 0 && (
          <p className="p-2 text-sm text-slate-500">
            No threads yet. Send a message in the chat.
          </p>
        )}

        {threads.map((thread) => (
          <div
            key={thread.id}
            data-testid="thread-row"
            className={`mb-1 rounded-md border p-2 ${
              thread.id === activeThreadId
                ? "border-[var(--accent)]"
                : "border-transparent hover:border-slate-300 dark:hover:border-slate-700"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectThread(thread.id)}
              className="block w-full truncate text-left text-sm text-slate-800 dark:text-slate-100"
            >
              {thread.name ?? "New conversation"}
              {thread.archived && (
                <span className="ml-1 text-xs text-slate-500">(archived)</span>
              )}
            </button>
            <div className="mt-1.5 flex flex-wrap gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => renameThread(thread.id, "Renamed")}
                className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-slate-600"
              >
                Rename
              </button>
              <button
                type="button"
                onClick={() => archiveThread(thread.id)}
                className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-slate-600"
              >
                Archive
              </button>
              <button
                type="button"
                onClick={() => deleteThread(thread.id)}
                className="rounded border border-rose-300 px-1.5 py-0.5 text-rose-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {/* #region pagination — the page's JSX, verbatim */}
        {hasMoreThreads && (
          <button
            onClick={fetchMoreThreads}
            disabled={isFetchingMoreThreads}
          >
            {isFetchingMoreThreads ? "Loading..." : "Load more"}
          </button>
        )}
        {/* #endregion */}
      </div>
    </div>
  );
}

export function ExtendedApp() {
  const [activeThreadId, setActiveThreadId] = useState<string | undefined>();
  const [chatEpoch, setChatEpoch] = useState(0);

  return (
    <div className="grid h-full grid-cols-1 lg:grid-cols-[18rem_1fr]">
      <div className="min-h-0 border-b border-slate-200 lg:border-b-0 lg:border-r dark:border-slate-800">
        <ExtendedSidebar
          activeThreadId={activeThreadId}
          onSelectThread={setActiveThreadId}
          onNewThread={() => {
            setActiveThreadId(undefined);
            setChatEpoch((n) => n + 1);
          }}
        />
      </div>
      <div className="flex min-h-0 flex-col">
        {activeThreadId && (
          <ThreadAgentStrip key={activeThreadId} threadId={activeThreadId} />
        )}
        <div className="min-h-0 flex-1">
          <CopilotChat key={chatEpoch} agentId="default" threadId={activeThreadId} />
        </div>
      </div>
    </div>
  );
}
