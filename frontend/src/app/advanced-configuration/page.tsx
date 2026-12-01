import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, Panel, TryIt } from "@/components/ui";

const MAX_STEPS = `const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  maxSteps: 5,
  tools: [searchDocs, createTicket],
});`;

const PROVIDER_PROPS = `<CopilotKitProvider
  runtimeUrl="/api/copilotkit"
  properties={{ model: "anthropic:claude-sonnet-4-6" }}
>
  {children}
</CopilotKitProvider>`;

const URL_DOWNLOAD_FACTORY = `import { createSafeUrlDownload } from "@copilotkit/runtime/v2";

factory: (ctx) =>
  streamText({
    // ...
    abortSignal: ctx.abortSignal,
    experimental_download: createSafeUrlDownload({ signal: ctx.abortSignal }),
  }),`;

const OPTIONS: [string, string, string][] = [
  ["model", "string | LanguageModel", "none"],
  ["apiKey", "string", "env var"],
  ["maxSteps", "number", "1 (10 when learned skills load)"],
  ["toolChoice", "\"auto\" | \"required\" | \"none\" | { type: \"tool\", toolName }", "\"auto\""],
  ["maxOutputTokens", "number", "none"],
  ["temperature", "number", "none"],
  ["topP", "number", "none"],
  ["topK", "number", "none"],
  ["presencePenalty", "number", "none"],
  ["frequencyPenalty", "number", "none"],
  ["stopSequences", "string[]", "none"],
  ["seed", "number", "none"],
  ["maxRetries", "number", "none"],
  ["prompt", "string", "none"],
  ["tools", "ToolDefinition[]", "[]"],
  ["mcpServers", "MCPClientConfig[]", "[]"],
  ["mcpClients", "MCPClientProvider[]", "[]"],
  ["overridableProperties", "string[]", "[]"],
  ["providerOptions", "Record<string, any>", "none"],
  ["forwardSystemMessages", "boolean", "false"],
  ["forwardDeveloperMessages", "boolean", "false"],
  ["urlDownload", "\"disabled\" | SafeUrlDownloadOptions | Experimental_DownloadFunction", "public addresses only"],
  ["capabilities", "Partial<AgentCapabilities>", "inferred"],
  ["learnedSkills", "BuiltInAgentLearnedSkillsOptions", "none"],
];

const F = "frontend/src/copilotkit/capabilities/advanced-configuration.ts";

export default function Page() {
  return (
    <>
      <RouteHeader path="/advanced-configuration" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The constructor options beyond <code>model</code>. Each runnable sample
          on the page is its own agent here, picked from a dropdown. Most change
          how the model writes; two change how the agent behaves:{" "}
          <code>maxSteps</code> (whether the model speaks again after a tool
          result) and <code>overridableProperties</code>, the whitelist of
          settings a browser may replace per run through the provider&apos;s{" "}
          <code>properties</code>.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Do you sell replacement widgets?  (System prompt sample)",
              "Which model are you, and what is your role? Answer in one sentence.  (Overridable sample, each preset)",
            ]}
            expect={
              <>
                System prompt: the reply speaks as Acme Corp support. Overridable:
                the published preset runs on Claude Sonnet 4.6 (check the run&apos;s{" "}
                <code>forwardedProps.model</code> in the Inspector); the{" "}
                <code>prompt</code> preset answers in pirate dialect; the{" "}
                <code>maxOutputTokens: 12</code> preset answers at full length,
                because that key is not whitelisted and is ignored.
              </>
            }
            fail="The pirate preset reads like the others (overrides not honoured), the 12-token preset truncates (whitelist not enforced), or the generation / OpenAI reasoning samples error — see the warning below."
          />
        </div>
      </Panel>

      <Panel title="The agents" description="Each sample unchanged, renamed from the page's `agent` to the option it shows.">
        <SourceCodeGroup
          files={[
            { file: F, region: "tool-choice" },
            { file: F, region: "system-prompt" },
            { file: F, region: "generation" },
            { file: F, region: "provider-openai" },
            { file: F, region: "provider-anthropic" },
            { file: F, region: "overridable" },
            { file: F, region: "message-forwarding" },
            { file: F, region: "url-download" },
          ]}
        />
      </Panel>

      <Panel title="The demo">
        <SourceCode file="frontend/src/app/advanced-configuration/demo-chat/page.tsx" />
      </Panel>

      <Panel title="Samples shown, not run">
        <div className="space-y-4">
          <CodeBlock
            code={MAX_STEPS}
            filename="Multi-step tool calling — as published (searchDocs / createTicket call an undefined search() and db; see Server Tools)"
            language="ts"
          />
          <CodeBlock
            code={PROVIDER_PROPS}
            filename="Overridable properties, frontend — as published (the demo's first preset sends exactly this)"
            language="tsx"
          />
          <CodeBlock
            code={URL_DOWNLOAD_FACTORY}
            filename="URL attachments in AI SDK factory mode — as published"
            language="ts"
          />
        </div>
      </Panel>

      <Panel title="Full configuration reference">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[38rem] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500 dark:border-slate-700">
                <th className="pb-2 pr-4 font-medium">Option</th>
                <th className="pb-2 pr-4 font-medium">Type</th>
                <th className="pb-2 font-medium">Default</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {OPTIONS.map(([name, type, def]) => (
                <tr key={name} className="align-top">
                  <td className="py-2 pr-4 font-mono text-xs text-slate-800 dark:text-slate-100">{name}</td>
                  <td className="py-2 pr-4 font-mono text-xs text-slate-600 dark:text-slate-400">{type}</td>
                  <td className="py-2 font-mono text-xs text-slate-600 dark:text-slate-400">{def}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      <Callout tone="warn" title="Doc risks kept as published">
        <ul className="space-y-1.5">
          <li>
            · The page calls <code>gpt-6-luna</code> a reasoning model (the{" "}
            <code>reasoningEffort</code> sample). OpenAI reasoning models
            usually reject <code>temperature</code> / <code>topP</code>; whether
            the AI SDK strips them for this id or the API returns a 400 is what
            the Generation parameters and Overridable samples (both set{" "}
            <code>temperature</code>) will show.
          </li>
          <li>
            · <code>stopSequences: [&quot;END&quot;]</code> stops any reply at
            the first literal <code>END</code>.
          </li>
          <li>
            · Message forwarding and URL attachments are configured but inert in
            a text-only chat: this demo sends no system/developer messages and no
            URL attachments. Invalid <code>urlDownload</code> options would
            throw at agent construction, i.e. on the first request to{" "}
            <code>/api/copilotkit</code>, taking every route with it.
          </li>
        </ul>
      </Callout>

      <Callout tone="info" title="Changed on the page since the last sync">
        <ul className="space-y-1.5">
          <li>· Every sample now uses <code>openai:gpt-6-luna</code>; the OpenAI reasoning sample moved off <code>o3</code>.</li>
          <li>· New: the frontend half of overridable properties (<code>properties</code> on the provider) and a warning that browser-chosen <code>model</code>/<code>prompt</code> run on your keys.</li>
          <li>· New reference rows: <code>capabilities</code> and <code>learnedSkills</code>; <code>maxSteps</code> defaults to 10 when learned skills load.</li>
        </ul>
      </Callout>
    </>
  );
}
