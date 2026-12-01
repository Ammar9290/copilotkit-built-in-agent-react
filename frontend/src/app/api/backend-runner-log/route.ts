import { NextResponse } from "next/server";

import { recentRunnerCalls } from "@/copilotkit/backend/my-runner";

/**
 * Harness instrumentation, not doc code: reads back what MyRunner recorded so
 * the AgentRunner demo can show run()/connect() being called.
 */
export const dynamic = "force-dynamic";

export const GET = async () => NextResponse.json({ calls: recentRunnerCalls() });
