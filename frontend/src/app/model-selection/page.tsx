import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

import { MODEL_TABLE } from "./_demo/model-table";

const ENV = `# OpenAI
OPENAI_API_KEY=sk-...

# Anthropic
ANTHROPIC_API_KEY=sk-ant-...

# Google
GOOGLE_API_KEY=...

# MiniMax
MINIMAX_API_KEY=...

# Optional: use the China endpoint
MINIMAX_BASE_URL=https://api.minimaxi.com/v1`;

const COMPATIBLE_ENV = `OPENAI_BASE_URL=https://api.groq.com/openai/v1
OPENAI_API_KEY=gsk_...

OPENAI_BASE_URL=https://my-gateway.example.com/v1
COPILOTKIT_OPENAI_API=responses`;

const CUSTOM_KEY = `const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  apiKey: process.env.MY_OPENAI_KEY,
});`;

const CUSTOM_MODEL = `import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai";

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const agent = new BuiltInAgent({
  model: openai("my-fine-tuned-model"),
});`;

const AZURE = `import { createAzure } from "@ai-sdk/azure";

const azure = createAzure({
  resourceName: "my-resource",
  apiKey: process.env.AZURE_API_KEY,
});

const agent = new BuiltInAgent({
  model: azure("my-deployment"),
});`;

const PROVIDER_CHAT = `import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai";

const provider = createOpenAI({
  apiKey: process.env.PROVIDER_API_KEY,
  baseURL: "https://api.example-provider.com/v1",
});

const agent = new BuiltInAgent({
  model: provider.chat("provider-model-id"),
});`;

const OPENROUTER = `import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai";

// OpenRouter: one key, hundreds of models behind an OpenAI-compatible API
const openrouter = createOpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const agent = new BuiltInAgent({
  model: openrouter.chat("anthropic/claude-sonnet-4-6"),
});`;

const F = "frontend/src/copilotkit/capabilities/model-selection.ts";

export default function Page() {
  const count = MODEL_TABLE.reduce((n, g) => n + g.models.length, 0);

  return (
    <>
      <RouteHeader path="/model-selection" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          A <code>BuiltInAgent</code> takes its model as a{" "}
          <code>provider:model</code> string (or <code>provider/model</code>) and
          resolves it to an AI SDK provider, reading that provider&apos;s key from
          the environment. The demo covers all {count} specifiers in the
          page&apos;s tables. The four the page prints a constructor for run on
          that exact agent; the rest run on one agent with{" "}
          <code>overridableProperties: [&quot;model&quot;]</code>, the per-request
          route the page&apos;s closing callout names.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Which model and provider are you? Answer in one line.",
              "Write a haiku about tide pools.  (once per model)",
            ]}
            expect={
              <>
                A streamed reply on whichever specifier the dropdown shows;
                switching starts a fresh chat. The header shows{" "}
                <code>agentId=model-openai</code> etc. for the page&apos;s
                samples and <code>forwardedProps.model=…</code> for the rest — the
                Inspector&apos;s run input is the authoritative check, since
                self-reported model names are unreliable.
              </>
            }
            fail="A run error naming the model: the id does not exist for that provider or the key cannot reach it. Nothing validates an id until the provider is called — that is what this route checks row by row. A provider whose key is unset shows a notice instead of a chat."
          />
        </div>
      </Panel>

      <Panel
        title="The agents"
        description="The page's four per-provider samples, unchanged, plus the overridable agent for the other rows."
      >
        <SourceCodeGroup
          files={[
            { file: F, region: "openai" },
            { file: F, region: "anthropic" },
            { file: F, region: "google" },
            { file: F, region: "minimax" },
            { file: F, region: "overridable" },
            { file: "frontend/src/app/model-selection/_demo/model-table.ts", region: "model-table" },
          ]}
        />
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/model-selection/demo-chat/page.tsx" },
            { file: "frontend/src/app/model-selection/demo-chat/sections.tsx" },
          ]}
        />
      </Panel>

      <Panel title="Environment variables — as published">
        <CodeBlock code={ENV} filename=".env" language="bash" />
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          This repo&apos;s <code>.env.local</code> has OpenAI, Google and Anthropic
          keys; MiniMax rows show the unset notice unless{" "}
          <code>MINIMAX_API_KEY</code> is added.
        </p>
      </Panel>

      <Panel
        title="Reference only — not run here"
        description="Each needs an endpoint, a key or a package this repo does not have."
      >
        <div className="space-y-4">
          <CodeBlock code={COMPATIBLE_ENV} filename="OpenAI-compatible endpoints — as published" language="bash" />
          <CodeBlock code={CUSTOM_KEY} filename="Explicit apiKey — as published" language="ts" />
          <CodeBlock code={CUSTOM_MODEL} filename="Custom Models (AI SDK) — as published" language="ts" />
          <CodeBlock code={AZURE} filename="Azure — as published (needs @ai-sdk/azure@ai-v6, not installed)" language="ts" />
          <CodeBlock code={PROVIDER_CHAT} filename="provider.chat(model) — as published" language="ts" />
          <CodeBlock code={OPENROUTER} filename="OpenRouter — as published" language="ts" />
        </div>
      </Panel>

      <Callout tone="warn" title="Doc issues kept as published">
        <ul className="space-y-1.5">
          <li>
            · The OpenAI table now has a single row, <code>openai:gpt-6-luna</code>{" "}
            (it listed thirteen at the last sync).
          </li>
          <li>
            · The &quot;How it works&quot; table&apos;s first row is malformed:{" "}
            <code>| GPT-6 Luna | `openai:gpt-6-luna` |</code> — two cells in a
            three-column table (model string, AI SDK provider, resolved call),
            so the OpenAI provider and resolved call are missing.
          </li>
          <li>
            · Whether <code>gpt-6-luna</code>, <code>claude-opus-4-8</code>,{" "}
            <code>gemini-3.8-flash</code> and <code>MiniMax-M3</code> exist on the
            providers is exactly what this route tests; ids are sent unchanged.
          </li>
        </ul>
      </Callout>

      <Callout tone="info" title="Per-request model choice">
        The page keeps the model on the agent and describes{" "}
        <code>overridableProperties: [&quot;model&quot;]</code> as the opt-in for
        per-request choice, warning that it lets any browser pick any provider on
        your keys. This harness accepts that for the overridable agent because it
        is a local test bench.
      </Callout>
    </>
  );
}
