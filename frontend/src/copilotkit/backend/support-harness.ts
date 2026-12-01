/**
 * HARNESS STAND-INS — not doc code.
 *
 * The page defines the `SupportClient` interface but no implementation, so
 * `cannedSupportClient` answers from a tiny lookup after a short delay.
 *
 * `SupportAgentWithoutClone` is the page's "symptom when clone is missing"
 * made runnable: the same agent with the `clone` override undone, so the
 * runtime's per-request copy has no `client` and every run fails with
 * `Cannot read properties of undefined (reading 'answer')`.
 */
import { AbstractAgent } from "@ag-ui/client";

import { SupportAgent, type SupportClient } from "./support-agent";

export const cannedSupportClient: SupportClient = {
  answer(question, signal) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const q = question.toLowerCase();
        if (q.includes("refund")) {
          resolve("Support: refunds go back to the original card within 5 business days.");
        } else if (q.includes("password")) {
          resolve("Support: use 'Forgot password' on the sign-in page; the link is valid for 1 hour.");
        } else {
          resolve(`Support: I logged your question ("${question}") as ticket #${Math.floor(Math.random() * 9000) + 1000}.`);
        }
      }, 400);
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        reject(new Error("aborted"));
      });
    });
  },
};

export class SupportAgentWithoutClone extends SupportAgent {
  // Skip SupportAgent.clone and use the base AbstractAgent.clone, which never
  // copies `client` — exactly the agent the page warns about.
  override clone(): SupportAgent {
    return AbstractAgent.prototype.clone.call(this) as SupportAgent;
  }
}
