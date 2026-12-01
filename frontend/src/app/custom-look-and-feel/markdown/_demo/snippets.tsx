"use client";

/**
 * The Markdown Rendering page's samples, as published. The page ships no
 * showcase demo; each sample talks to the root provider's `default` agent.
 */

import { CopilotChat } from "@copilotkit/react-core/v2";

// Harness: the page's sample references `my-link` / `my-heading` classes but
// publishes no CSS for them; ./markdown-demo.css gives them a visible look.
import "./markdown-demo.css";

//#region restyle-tags
export function Chat() {
  return (
    <CopilotChat
      messageView={{
        assistantMessage: {
          markdownRenderer: {
            components: {
              a: ({ node, children, ...props }) => (
                <a {...props} className="my-link">
                  {children}
                </a>
              ),
              h2: ({ node, children, ...props }) => (
                <h2 {...props} className="my-heading">
                  {children}
                </h2>
              ),
            },
          },
        },
      }}
    />
  );
}
//#endregion

export function ClassStringChat() {
  //#region class-string
  return (
    <CopilotChat
      messageView={{
        assistantMessage: { markdownRenderer: "text-sm leading-7" },
      }}
    />
  );
  //#endregion
}

//#region replace-renderer
const PlainText = ({ content }: { content: string }) => (
  <pre className="whitespace-pre-wrap">{content}</pre>
);
//#endregion

export function PlainTextChat() {
  return (
    //#region replace-renderer-use
    <CopilotChat
      messageView={{ assistantMessage: { markdownRenderer: PlainText } }}
    />
    //#endregion
  );
}
