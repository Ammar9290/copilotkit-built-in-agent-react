/**
 * Page id -> action. Pages not listed run the standard prompt-and-reply take.
 * Built-in Agent + React (BIA). Only working pages are filmed; a take that fails is not delivered.
 */
import { type ActionContext, type PageActionHandler, type PageRecordConfig } from '../core/types';
import { runStandardAction } from '../core/actions';
import { type Page } from 'playwright';

import { waitForPageReady } from '../core/page-ready';
import {
  BACKEND_ACTIONS,
  runA2uiDynamicAction,
  runChatControlsAction,
  runGenuiAction,
  runHeadlessThreadsAction,
  runKeyboardSendAction,
  runOpenGenUiAction,
  runPromptOrError,
  runThreadsDrawerAction,
} from './bia.actions';

/** Keys are page ids from `config/pages.config.ts`. Doctor flags any orphans. */
export const ACTION_MAP: Record<string, PageActionHandler> = {
  // Generative UI pages answer with a surface (often no assistant text): the keyboard take's surface-as-reply check.
  'generative-ui-components': runKeyboardSendAction,
  'generative-ui-components-surfaces': runKeyboardSendAction,
  'generative-ui-components-catalogs': runKeyboardSendAction,
  'generative-ui-components-standard-catalog': runKeyboardSendAction,
  'generative-ui-components-state-and-actions': runGenuiAction,
  'generative-ui-components-theming': runKeyboardSendAction,
  'generative-ui-components-transports': runKeyboardSendAction,
  'generative-ui-components-markdown-mode': runKeyboardSendAction,
  'generative-ui-components-from-a2ui': runKeyboardSendAction,
  'generative-ui-a2ui-dynamic-schema': runA2uiDynamicAction,
  'generative-ui-a2ui-fixed-schema': runPromptOrError,
  'generative-ui-json-render': runKeyboardSendAction,
  'generative-ui-hashbrown': runKeyboardSendAction,
  'generative-ui-tool-based': runPromptOrError,
  'generative-ui-open-generative-ui': runOpenGenUiAction,
  'custom-look-and-feel-headless-ui': runKeyboardSendAction,
  // Slot markers' copy badges are <button>s labelled "...SendButton"; the shared chatSubmit selector would click them.
  'custom-look-and-feel-slots': runKeyboardSendAction,
  // The controlled sidebar starts closed: open it with the page's own button, then rate a reply.
  'prebuilt-components-chat-controls': runChatControlsAction,
  'prebuilt-components-copilot-threads-drawer': runThreadsDrawerAction,
  'headless-threads': runHeadlessThreadsAction,
  // Backend pages: chat on the page's runtime, then the event log / route probes it documents.
  ...BACKEND_ACTIONS,
};

export async function executePageAction(
  page: Page,
  config: PageRecordConfig,
  rootPath: string,
  ctx: ActionContext,
): Promise<void> {
  if (!config.docOnly) await waitForPageReady(page, { label: config.id });

  const handler = ACTION_MAP[config.id] ?? runStandardAction;
  await handler(page, config, rootPath, ctx);
}
