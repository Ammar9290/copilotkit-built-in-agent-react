import { RouteHeader } from "@/components/route-header";
import { SourceCode, SourceCodeGroup } from "@/components/source-code";
import { Callout, CodeBlock, KeyValue, Panel, TryIt } from "@/components/ui";

const FILE = "frontend/src/app/human-in-the-loop/governed-actions/_doc/governed-action.tsx";

const DOC_AGENT_PY = String.raw`import hashlib
import json

from langchain_core.tools import tool
from langgraph.types import interrupt


@tool
def send_email(to: str, subject: str, body: str) -> str:
    """Send an email. The user must approve it first."""
    arguments = {"to": to, "subject": subject, "body": body}
    action = {
        # Derive the id from the arguments: LangGraph runs the tool again on resume.
        "id": hashlib.sha256(json.dumps(arguments, sort_keys=True).encode()).hexdigest()[:16],
        "summary": f"Send an email to {to}",
        "tool": "send_email",
        "reference": "policy:outbound-email",
        "verdict": "require_approval",
        "arguments": arguments,
    }

    response = interrupt({"action": action})

    if (
        isinstance(response, dict)
        and response.get("approved")
        and response.get("actionId") == action["id"]
        and response.get("reference") == action["reference"]
    ):
        deliver_email(to, subject, body)  # your own email client
        return f"Email sent to {to}."

    return "The user did not approve this action. The email was not sent."`;

export default function Page() {
  return (
    <>
      <RouteHeader path="/human-in-the-loop/governed-actions" />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          An approval checkpoint for actions with side effects. The agent
          proposes an action envelope (summary, tool, policy reference,
          verdict, arguments). The card then handles each verdict the same way
          every time: <code>allow</code> resolves at once, <code>deny</code>{" "}
          closes without asking, and <code>require_approval</code> waits for
          Approve or Reject. The decision goes back with the action id and the
          reference, so it cannot be replayed against a different action.
        </p>
        <div className="mt-4">
          <KeyValue
            rows={[
              ["useHumanInTheLoop path", "approve_governed_action: live on the default agent"],
              ["useInterrupt path", "GovernedActionApproval: mounted, but inert (the built-in agent emits no interrupts)"],
            ]}
          />
        </div>
        <div className="mt-4">
          <TryIt
            prompts={[
              "Send an email to ops@example.com saying the deploy is done. Get my approval first with approve_governed_action, verdict require_approval.",
              "Propose a discount action with approve_governed_action and verdict allow.",
            ]}
            expect="First prompt: a card reading 'User approval required' appears in the chat, with the summary, 'Tool: …', 'Reference: …', the JSON arguments, and 'Approve and run' / 'Reject' buttons. Click Reject and the agent replies that it did not send the email. Second prompt: the card shows 'Allowed by policy' briefly with no buttons, and the agent continues without waiting."
            fail="The agent answers in prose with no card (the tool never reached the model). Or the card stays up after a click: the respond call was lost."
          />
        </div>
      </Panel>

      <Panel
        title="The page's code, verbatim"
        description="All three TypeScript blocks in one file, in page order, plus a harness region that mounts them."
      >
        <SourceCodeGroup
          files={[
            { file: FILE, region: "envelope" },
            { file: FILE, region: "use-interrupt" },
            { file: FILE, region: "hitl-tool" },
            { file: FILE, region: "harness" },
          ]}
        />
      </Panel>

      <Panel
        title="Backend sample (LangGraph Python, reference only)"
        description="The page's agent side for the interrupt path. It does not apply to the built-in agent and is not run."
      >
        <CodeBlock code={DOC_AGENT_PY} filename="agent.py (as published)" language="python" />
      </Panel>

      <Callout tone="warn" title="Doc problems kept as published">
        <ul className="space-y-1.5">
          <li>
            · <code>z.record(z.unknown())</code> is the zod 3 signature. This
            repo has zod 4, so tsc reports <em>Expected 2-3 arguments</em> (it
            still runs: zod 4.6 accepts one argument at runtime).
          </li>
          <li>
            · The <code>useInterrupt</code> <code>render</code> returns{" "}
            <code>null</code> when there is no action. The 1.89.0 types require
            a ReactElement, so tsc reports TS2322.
          </li>
          <li>
            · <code>GovernedActionCard</code> calls <code>onApprove</code>/
            <code>onBlock</code> from an effect whose deps omit them. This is
            harmless here because the callbacks only respond once.
          </li>
          <li>
            · The page publishes no prompt that makes the model call{" "}
            <code>approve_governed_action</code>, and no server-side policy
            check, so the prompts above name the tool and verdict outright.
            The verdict in the envelope is whatever the model sends, so this
            is not a real policy gate.
          </li>
        </ul>
      </Callout>

      <Panel title="Harness wrapper">
        <SourceCode file="frontend/src/app/human-in-the-loop/governed-actions/demo-chat/page.tsx" />
      </Panel>
    </>
  );
}
