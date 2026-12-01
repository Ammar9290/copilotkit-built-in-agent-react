import "server-only";

import { InMemoryAgentRunner } from "@copilotkit/runtime/v2";

/**
 * AgentRunner and persistence › Extending a runner for a custom backend.
 *
 * The class body is the page's, comments included. The two `record(...)`
 * lines are the harness's only addition: without them nothing on screen
 * proves the override is on the hot path. They feed the log that
 * /api/backend-runner-log serves to the demo.
 */
//#region my-runner
export class MyRunner extends InMemoryAgentRunner {
  override run(request: Parameters<InMemoryAgentRunner["run"]>[0]) {
    // persist request.threadId / input here, then delegate
    record("run", request.threadId, request.input?.messages?.length);
    return super.run(request);
  }

  override connect(request: Parameters<InMemoryAgentRunner["connect"]>[0]) {
    // re-hydrate the thread from your store before re-attaching
    record("connect", request.threadId);
    return super.connect(request);
  }
}
//#endregion

export interface RunnerCall {
  method: "run" | "connect";
  threadId: string;
  /** For `run`: how many messages the input carried. */
  messages?: number;
  at: string;
}

/**
 * Process memory, kept on globalThis so Next's dev-mode module reloading does
 * not split it from the runner that writes it. Dies with the process — the same
 * property the page warns about for InMemoryAgentRunner itself.
 */
const store = globalThis as unknown as { __backendRunnerLog?: RunnerCall[] };
const calls: RunnerCall[] = (store.__backendRunnerLog ??= []);

function record(method: RunnerCall["method"], threadId: string | undefined, messages?: number) {
  calls.unshift({
    method,
    threadId: threadId ?? "(none)",
    messages,
    at: new Date().toISOString(),
  });
  calls.length = Math.min(calls.length, 50);
}

export function recentRunnerCalls(): RunnerCall[] {
  return [...calls];
}
