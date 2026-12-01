import type { RouteMeta } from "@/lib/nav-config";

/** Every demo backed by the Code tab's TanStack factories hits the same installed-version break. */
const TANSTACK_NOTE =
  "Agent is the Code tab's TanStack factory: installed @tanstack/ai 1.0.1 makes chat() throw “chat() needs a threadId” (the showcase pins @tanstack/ai 0.35.0 / @tanstack/ai-openai 0.15.6). Kept verbatim.";

/** Nav entries for this section, in doc-sidebar order. Edit only this file. */
export const routes: RouteMeta[] = [
  {
    path: "/prebuilt-components",
    title: "Prebuilt Components",
    docPath: "/prebuilt-components",
    folder: "Chat",
    summary:
      "The inline `<CopilotChat>` surface — the showcase's agentic-chat demo, its own `<CopilotKit>` and the `agentic_chat` agent.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "The page's markdown is titled \"CopilotChat\" and is byte-identical to /prebuilt-components/chat.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/prebuilt-components/chat",
    title: "CopilotChat",
    docPath: "/prebuilt-components/chat",
    folder: "Chat › Prebuilt Components",
    summary:
      "Same page as Prebuilt Components (byte-identical markdown), implemented again against the same agentic-chat demo.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Duplicate of /prebuilt-components in the live docs. Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/prebuilt-components/sidebar",
    title: "CopilotSidebar",
    docPath: "/prebuilt-components/sidebar",
    folder: "Chat › Prebuilt Components",
    summary:
      "A docked sidebar opened by default (`defaultOpen`) against the `prebuilt-sidebar` agent, with suggestion pills.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/prebuilt-components/popup",
    title: "CopilotPopup",
    docPath: "/prebuilt-components/popup",
    folder: "Chat › Prebuilt Components",
    summary:
      "A floating popup opened by default with a custom input placeholder via `labels`, against the `prebuilt-popup` agent.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/prebuilt-components/chat-controls",
    title: "Open, close, and feedback",
    docPath: "/prebuilt-components/chat-controls",
    folder: "Chat › Prebuilt Components",
    summary:
      "Controlled `open`/`onOpenChange`, `setModalOpen` from the chat configuration context, `defaultOpen`, and thumbs-up/down handlers on the assistant message slot.",
    status: "partial",
    statusNote: "Built from the page's inline samples (no showcase demo). Not browser-verified.",
    hasDemo: true,
  },
  {
    path: "/custom-look-and-feel/css",
    title: "CSS Customization",
    docPath: "/custom-look-and-feel/css",
    folder: "Chat › Custom Look and Feel",
    summary:
      "The showcase's scoped `theme.css`: shadcn tokens re-pointed on `[data-copilotkit]` and `.copilotKit*` class overrides under one wrapper.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/custom-look-and-feel/slots",
    title: "Slots (Subcomponents)",
    docPath: "/custom-look-and-feel/slots",
    folder: "Chat › Custom Look and Feel",
    summary:
      "The showcase's \"slot atlas\": every overridable CopilotChat slot replaced by an outlined, labelled wrapper.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/custom-look-and-feel/markdown",
    title: "Markdown Rendering",
    docPath: "/custom-look-and-feel/markdown",
    folder: "Chat › Custom Look and Feel",
    summary:
      "The `markdownRenderer` slot three ways: a Streamdown `components` map, a class string, and a full PlainText replacement.",
    status: "partial",
    statusNote: "Built from the page's inline samples (no showcase demo). Not browser-verified.",
    hasDemo: true,
  },
  {
    path: "/custom-look-and-feel/headless-ui",
    title: "Headless UI",
    docPath: "/custom-look-and-feel/headless-ui",
    folder: "Chat › Custom Look and Feel",
    summary:
      "A hand-built chat over `useAgent`, `useCopilotKit`, `useRenderToolCall` and `useRenderActivityMessage` — tool cards, a frontend component, suggestions and attachments, no CopilotChat.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Served from /api/copilotkit-headless-complete instead of the doc's /api/copilotkit-mcp-apps. shadcn UI pieces are stand-ins. Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/custom-look-and-feel/reasoning-messages",
    title: "Reasoning Messages",
    docPath: "/custom-look-and-feel/reasoning-messages",
    folder: "Chat › Custom Look and Feel",
    summary:
      "The built-in reasoning card, the custom `ReasoningBlock` slot, and the page's header/contentView sub-slot and render-prop samples.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Depends on gpt-6-luna streaming a reasoning summary. Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/multimodal-attachments",
    title: "Multimodal Attachments",
    docPath: "/multimodal-attachments",
    folder: "Chat",
    summary:
      "`attachments` on CopilotChat: enable, restrict by MIME/size, a base64 `onUpload`, and `onUploadFailed` / `onError` handling.",
    status: "partial",
    statusNote:
      "The page embeds no demo; built from its inline samples against agent `my-agent`. Not browser-verified.",
    hasDemo: true,
  },
  {
    path: "/voice",
    title: "Voice",
    docPath: "/voice",
    folder: "Chat",
    summary:
      "A dedicated runtime with a `transcriptionService`, so CopilotChat shows a mic button; plus the sample-audio button that fills the composer without a mic.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Needs the `openai` package (5.x) at top level and OPENAI_TRANSCRIPTION_API_KEY for the mic. Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
  {
    path: "/generative-ui/reasoning",
    title: "Reasoning",
    docPath: "/generative-ui/reasoning",
    folder: "Chat",
    summary:
      "The same two reasoning demos as Reasoning Messages, framed as generative UI: default card vs. a custom `reasoningMessage` component.",
    status: "broken",
    statusNote: TANSTACK_NOTE + " " + "Shares agents and demo files with /custom-look-and-feel/reasoning-messages. Not browser-verified.",
    hasDemo: true,
    nestedProvider: true,
  },
];
