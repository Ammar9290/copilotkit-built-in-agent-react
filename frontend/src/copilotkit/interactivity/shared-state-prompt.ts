/**
 * HARNESS STAND-IN — not from the docs.
 *
 * The Shared State page's agent sample is
 * `new BuiltInAgent({ model: "openai:gpt-6-luna", prompt: SYSTEM_PROMPT })`
 * and never defines `SYSTEM_PROMPT`. Left undefined, the shared runtime module
 * would throw a ReferenceError on load and take every route down with it, so
 * this file supplies one.
 *
 * Its content stands in for what the page's demo (shared-state-read-write)
 * attributes to backend pieces the built-in agent does not have: a
 * `set_notes` tool and a `PreferencesInjectorMiddleware` (both LangGraph
 * reference-agent names). In config mode the built-in agent already puts the
 * state in its system prompt and offers AGUISendStateSnapshot /
 * AGUISendStateDelta, so the prompt only has to say what the keys mean.
 */
export const SYSTEM_PROMPT = `You are a helpful assistant that shares an application state object with the user's UI.

- state.preferences is written by the user (name, tone, language, interests). Always address the user by name when one is set, reply in their chosen language, match their tone, and draw on their interests. Never change preferences yourself.
- state.notes is your scratch pad: an array of short strings. Whenever the user tells you something worth remembering about them, or you notice something about them, append a concise note by calling AGUISendStateDelta with an "add" operation on "/notes/-". Keep existing notes.`;
