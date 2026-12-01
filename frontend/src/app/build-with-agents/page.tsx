import { RouteHeader } from "@/components/route-header";
import { Callout, CodeBlock, KeyValue, Panel, TryIt } from "@/components/ui";

/** Config samples from the page, verbatim (one per tool; HTTP variant where it offers both). */
const SKILLS = `npx skills add CopilotKit/CopilotKit/skills -y`;

const CLAUDE_CODE = `claude mcp add --transport sse copilotkit-mcp https://mcp.copilotkit.ai/sse --scope project`;
const CLAUDE_CODE_MGMT = `# View server details
claude mcp get copilotkit-mcp

# Remove server if needed
claude mcp remove copilotkit-mcp -s project`;

const CURSOR = `{
  "mcpServers": {
    "CopilotKit MCP": {
      "url": "https://mcp.copilotkit.ai/mcp"
    }
  }
}`;

const CODEX = `codex mcp add copilotkit --url https://mcp.copilotkit.ai/mcp`;
const CODEX_TOML = `[mcp_servers.copilotkit]
url = "https://mcp.copilotkit.ai/mcp"`;

const VSCODE = `{
  "servers": {
    "CopilotKit MCP": {
      "url": "https://mcp.copilotkit.ai/sse"
    }
  }
}`;

const STDIO = `{
  "command": "npx",
  "args": ["-y", "mcp-remote", "https://mcp.copilotkit.ai/mcp"]
}`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/build-with-agents" />

      <Callout tone="info" title="Reference route — nothing runs inside the app">
        This page configures your coding agent (Claude Code, Cursor, Codex,
        …), not the CopilotKit app. There is no UI feature to exercise here;
        the checks below are done in your editor or terminal.
      </Callout>

      <Panel title="What it covers">
        <KeyValue
          rows={[
            [
              "Skills",
              <>
                Two skills: <code>copilotkit</code> (answer questions from the
                current docs/source, using the docs MCP server when available)
                and <code>copilotkit-cli</code> (scaffold, connect Intelligence,
                <code> copilotkit verify</code>). Installed per-project with one
                command.
              </>,
            ],
            [
              "MCP docs server",
              <>
                <code>https://mcp.copilotkit.ai/mcp</code> (Streamable HTTP) or{" "}
                <code>/sse</code>. The root URL 404s. Exposes a{" "}
                <code>search-docs</code> tool.
              </>,
            ],
          ]}
        />
      </Panel>

      <Panel title="Install the skills">
        <CodeBlock code={SKILLS} language="bash" />
      </Panel>

      <Panel title="MCP server config — per tool, as published">
        <div className="space-y-4">
          <CodeBlock code={CLAUDE_CODE} filename="Claude Code" language="bash" />
          <CodeBlock code={CLAUDE_CODE_MGMT} filename="Claude Code — management" language="bash" />
          <CodeBlock code={CURSOR} filename="Cursor — .cursor/mcp.json (HTTP)" language="json" />
          <CodeBlock code={CODEX} filename="Codex" language="bash" />
          <CodeBlock code={CODEX_TOML} filename="~/.codex/config.toml" language="toml" />
          <CodeBlock code={VSCODE} filename="GitHub Copilot — .vscode/mcp.json" language="json" />
          <CodeBlock code={STDIO} filename="Other / Windsurf — stdio via mcp-remote" language="json" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Claude Web/Desktop: Settings › Connectors › Add custom connector,
            name <code>CopilotKit</code>, URL{" "}
            <code>https://mcp.copilotkit.ai/sse</code>. Windsurf and Cline take
            the same JSON shape with <code>disabled</code>/<code>timeout</code>{" "}
            keys.
          </p>
        </div>
      </Panel>

      <Panel title="Check it (in your coding agent, not this app)">
        <TryIt
          prompts={[
            "Use CopilotKit's search-docs tool to find documentation for useFrontendTool.",
            "Help me add CopilotKit to this app. Look up the current setup in the CopilotKit docs first.",
          ]}
          expect={
            <>
              The agent makes a <code>search-docs</code> tool call and returns
              doc results; <code>claude mcp list</code> shows{" "}
              <code>copilotkit-mcp: … (SSE) - ✓ Connected</code>.
            </>
          }
          fail="No tool call (server not registered — check scope/file location), or a 404 (URL missing /mcp or /sse)."
        />
      </Panel>
    </>
  );
}
