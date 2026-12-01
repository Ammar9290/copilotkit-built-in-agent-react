/**
 * Every code sample on Deploy to any runtime except the Next.js App Router
 * ones (those run live in this app), extracted verbatim from the page markdown
 * (synced 2026-11-20) in page order. Reference only: they target other servers.
 */
export interface AdapterSample {
  section: string;
  tab: string;
  title: string;
  language: string;
  code: string;
}

export const ADAPTER_SAMPLES: AdapterSample[] = [
  {
    "section": "Multi-Route vs Single-Route",
    "tab": "",
    "title": "",
    "language": "json",
    "code": "{ \"method\": \"agent/run\", \"params\": { \"agentId\": \"default\" }, \"body\": { ... } }"
  },
  {
    "section": "Fetch-Native Runtimes",
    "tab": "",
    "title": "",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\n// 1. Create the runtime with your agent(s)\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// 2. Create a Fetch handler — takes Request, returns Response\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: true,\n});\n\n// 3. Serve it (Bun example — works the same with Deno.serve, CF Workers, etc.)\nBun.serve({ fetch: handler, port: 4000 });"
  },
  {
    "section": "Bun",
    "tab": "Multi-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\n// Configure the runtime with your agent(s)\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Create a Fetch handler with multi-route endpoints (GET /info, POST /agent/:id/run, etc.)\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: true,\n});\n\n// Bun natively supports Fetch handlers\nBun.serve({ fetch: handler, port: 4000 });"
  },
  {
    "section": "Bun",
    "tab": "Single-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Single-route mode: one POST endpoint that dispatches via JSON envelope\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  mode: \"single-route\",\n  cors: true,\n});\n\nBun.serve({ fetch: handler, port: 4000 });"
  },
  {
    "section": "Bun",
    "tab": "Existing server",
    "title": "server.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst copilotHandler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: true,\n});\n\nBun.serve({\n  port: 4000,\n  fetch(request) {\n    const url = new URL(request.url);\n\n    // Route CopilotKit requests to the handler\n    if (url.pathname.startsWith(\"/api/copilotkit\")) {\n      return copilotHandler(request);\n    }\n\n    // Your other routes\n    if (url.pathname === \"/health\") {\n      return Response.json({ status: \"healthy\" });\n    }\n\n    return Response.json({ status: \"ok\" });\n  },\n});"
  },
  {
    "section": "Deno",
    "tab": "Multi-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: true,\n});\n\n// Deno.serve natively accepts a Fetch handler\nDeno.serve({ port: 4000 }, handler);"
  },
  {
    "section": "Deno",
    "tab": "Single-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Single-route mode: one POST endpoint that dispatches via JSON envelope\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  mode: \"single-route\",\n  cors: true,\n});\n\nDeno.serve({ port: 4000 }, handler);"
  },
  {
    "section": "Deno",
    "tab": "Existing server",
    "title": "server.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst copilotHandler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: true,\n});\n\nDeno.serve({ port: 4000 }, (request) => {\n  const url = new URL(request.url);\n\n  // Route CopilotKit requests to the handler\n  if (url.pathname.startsWith(\"/api/copilotkit\")) {\n    return copilotHandler(request);\n  }\n\n  // Your other routes\n  if (url.pathname === \"/health\") {\n    return Response.json({ status: \"healthy\" });\n  }\n\n  return Response.json({ status: \"ok\" });\n});"
  },
  {
    "section": "Cloudflare Workers",
    "tab": "",
    "title": "",
    "language": "ts",
    "code": "const runtime = new CopilotRuntime({\n  agents: () => ({\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  }),\n});"
  },
  {
    "section": "Cloudflare Workers",
    "tab": "Multi-route",
    "title": "src/index.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nexport interface Env {\n  OPENAI_API_KEY: string;\n}\n\nexport default {\n  async fetch(request: Request, env: Env): Promise<Response> {\n    const runtime = new CopilotRuntime({\n      agents: {\n        default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n      },\n    });\n\n    // Workers use the Fetch API natively — handler plugs in directly\n    const handler = createCopilotRuntimeHandler({\n      runtime,\n      basePath: \"/api/copilotkit\",\n      cors: true,\n    });\n\n    return handler(request);\n  },\n};"
  },
  {
    "section": "Cloudflare Workers",
    "tab": "Single-route",
    "title": "src/index.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nexport interface Env {\n  OPENAI_API_KEY: string;\n}\n\nexport default {\n  async fetch(request: Request, env: Env): Promise<Response> {\n    const runtime = new CopilotRuntime({\n      agents: {\n        default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n      },\n    });\n\n    // Single-route: one POST endpoint with JSON envelope dispatch\n    const handler = createCopilotRuntimeHandler({\n      runtime,\n      basePath: \"/api/copilotkit\",\n      mode: \"single-route\",\n      cors: true,\n    });\n\n    return handler(request);\n  },\n};"
  },
  {
    "section": "Cloudflare Workers",
    "tab": "Existing worker",
    "title": "src/index.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nexport interface Env {\n  OPENAI_API_KEY: string;\n}\n\nexport default {\n  async fetch(request: Request, env: Env): Promise<Response> {\n    const url = new URL(request.url);\n\n    // Route CopilotKit requests to the handler\n    if (url.pathname.startsWith(\"/api/copilotkit\")) {\n      const runtime = new CopilotRuntime({\n        agents: {\n          default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n        },\n      });\n\n      const handler = createCopilotRuntimeHandler({\n        runtime,\n        basePath: \"/api/copilotkit\",\n        cors: true,\n      });\n\n      return handler(request);\n    }\n\n    // Your other routes\n    if (url.pathname === \"/health\") {\n      return Response.json({ status: \"healthy\" });\n    }\n\n    return Response.json({ status: \"ok\" });\n  },\n};"
  },
  {
    "section": "React Router (Framework Mode)",
    "tab": "Multi-route",
    "title": "app/routes/api.copilotkit.$.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport type { Route } from \"./+types/api.copilotkit.$\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n});\n\n// loader handles GET requests (e.g. /info)\nexport function loader({ request }: Route.LoaderArgs) {\n  return handler(request);\n}\n\n// action handles POST requests (e.g. /agent/:id/run)\nexport function action({ request }: Route.ActionArgs) {\n  return handler(request);\n}"
  },
  {
    "section": "React Router (Framework Mode)",
    "tab": "Single-route",
    "title": "app/routes/api.copilotkit.ts",
    "language": "ts",
    "code": "import { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport type { Route } from \"./+types/api.copilotkit\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Single-route: only action (POST) needed, no splat segment required\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  mode: \"single-route\",\n});\n\nexport function action({ request }: Route.ActionArgs) {\n  return handler(request);\n}"
  },
  {
    "section": "TanStack Start",
    "tab": "Multi-route",
    "title": "app/routes/api/copilotkit/$.ts",
    "language": "ts",
    "code": "import { createAPIFileRoute } from \"@tanstack/react-start/api\";\nimport { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n});\n\n// The $ splat matches all subpaths and forwards every Runtime method.\nexport const APIRoute = createAPIFileRoute(\"/api/copilotkit/$\")({\n  GET: ({ request }) => handler(request),\n  POST: ({ request }) => handler(request),\n  PATCH: ({ request }) => handler(request),\n  DELETE: ({ request }) => handler(request),\n});"
  },
  {
    "section": "TanStack Start",
    "tab": "Single-route",
    "title": "app/routes/api/copilotkit.ts",
    "language": "ts",
    "code": "import { createAPIFileRoute } from \"@tanstack/react-start/api\";\nimport { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Single-route: only POST needed, no $ splat required\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  mode: \"single-route\",\n});\n\nexport const APIRoute = createAPIFileRoute(\"/api/copilotkit\")({\n  POST: ({ request }) => handler(request),\n});"
  },
  {
    "section": "Node.js HTTP",
    "tab": "Multi-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { createServer } from \"node:http\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotNodeListener } from \"@copilotkit/runtime/v2/node\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// createCopilotNodeListener returns a Node request listener (req, res) => void\n// that bridges to the Fetch handler internally\nconst listener = createCopilotNodeListener({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: true,\n});\n\ncreateServer(listener).listen(4000, () => {\n  console.log(\"Listening at http://localhost:4000/api/copilotkit\");\n});"
  },
  {
    "section": "Node.js HTTP",
    "tab": "Single-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { createServer } from \"node:http\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotNodeListener } from \"@copilotkit/runtime/v2/node\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst listener = createCopilotNodeListener({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  mode: \"single-route\",\n  cors: true,\n});\n\ncreateServer(listener).listen(4000, () => {\n  console.log(\"Listening at http://localhost:4000/api/copilotkit\");\n});"
  },
  {
    "section": "Node.js HTTP",
    "tab": "Existing server",
    "title": "server.ts",
    "language": "ts",
    "code": "import { createServer } from \"node:http\";\nimport { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotNodeHandler } from \"@copilotkit/runtime/v2/node\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// 1. Create the Fetch handler\nconst copilotHandler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: true,\n});\n\n// 2. Wrap it as a Node (req, res) handler\nconst copilotNodeHandler = createCopilotNodeHandler(copilotHandler);\n\n// 3. Use it in your existing server with manual routing\nconst server = createServer(async (req, res) => {\n  const url = new URL(req.url ?? \"/\", `http://${req.headers.host}`);\n\n  // Route CopilotKit requests to the handler\n  if (url.pathname.startsWith(\"/api/copilotkit\")) {\n    return copilotNodeHandler(req, res);\n  }\n\n  // Your other routes\n  if (url.pathname === \"/health\") {\n    res.writeHead(200, { \"Content-Type\": \"application/json\" });\n    res.end(JSON.stringify({ status: \"healthy\" }));\n    return;\n  }\n\n  res.writeHead(200, { \"Content-Type\": \"application/json\" });\n  res.end(JSON.stringify({ status: \"ok\" }));\n});\n\nserver.listen(4000, () => {\n  console.log(\"Listening at http://localhost:4000\");\n});"
  },
  {
    "section": "Express",
    "tab": "",
    "title": "",
    "language": "text",
    "code": "npm install express cors"
  },
  {
    "section": "Express",
    "tab": "Multi-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import express from \"express\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotExpressHandler } from \"@copilotkit/runtime/v2/express\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst app = express();\n\n// Mount the CopilotKit router — creates Express routes under /api/copilotkit\napp.use(\n  createCopilotExpressHandler({\n    runtime,\n    basePath: \"/api/copilotkit\",\n    cors: true,\n  }),\n);\n\napp.listen(4000, () => {\n  console.log(\"Listening at http://localhost:4000/api/copilotkit\");\n});"
  },
  {
    "section": "Express",
    "tab": "Single-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import express from \"express\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotExpressHandler } from \"@copilotkit/runtime/v2/express\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst app = express();\n\n// Single-route: one POST endpoint that dispatches via JSON envelope\napp.use(\n  createCopilotExpressHandler({\n    runtime,\n    basePath: \"/api/copilotkit\",\n    mode: \"single-route\",\n    cors: true,\n  }),\n);\n\napp.listen(4000, () => {\n  console.log(\"Listening at http://localhost:4000/api/copilotkit\");\n});"
  },
  {
    "section": "Express",
    "tab": "Existing server",
    "title": "server.ts",
    "language": "ts",
    "code": "import express from \"express\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotExpressHandler } from \"@copilotkit/runtime/v2/express\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst app = express();\n\n// Your existing routes\napp.get(\"/\", (req, res) => {\n  res.json({ status: \"ok\" });\n});\n\napp.get(\"/health\", (req, res) => {\n  res.json({ status: \"healthy\" });\n});\n\n// Mount CopilotKit alongside your existing routes\napp.use(\n  createCopilotExpressHandler({\n    runtime,\n    basePath: \"/api/copilotkit\",\n    cors: true,\n  }),\n);\n\napp.listen(4000, () => {\n  console.log(\"Listening at http://localhost:4000\");\n});"
  },
  {
    "section": "Hono",
    "tab": "",
    "title": "",
    "language": "text",
    "code": "npm install hono @hono/node-server"
  },
  {
    "section": "Hono",
    "tab": "Multi-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { serve } from \"@hono/node-server\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotHonoHandler } from \"@copilotkit/runtime/v2/hono\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Returns a Hono app with CopilotKit routes mounted at basePath\nconst endpoint = createCopilotHonoHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n});\n\n// Serve the Hono app directly\nserve({ fetch: endpoint.fetch, port: 4000 }, () => {\n  console.log(\"Listening at http://localhost:4000/api/copilotkit\");\n});"
  },
  {
    "section": "Hono",
    "tab": "Single-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { serve } from \"@hono/node-server\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotHonoHandler } from \"@copilotkit/runtime/v2/hono\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Single-route: one POST endpoint that dispatches via JSON envelope\nconst endpoint = createCopilotHonoHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  mode: \"single-route\",\n});\n\nserve({ fetch: endpoint.fetch, port: 4000 }, () => {\n  console.log(\"Listening at http://localhost:4000/api/copilotkit\");\n});"
  },
  {
    "section": "Hono",
    "tab": "Existing server",
    "title": "server.ts",
    "language": "ts",
    "code": "import { Hono } from \"hono\";\nimport { serve } from \"@hono/node-server\";\nimport { CopilotRuntime, BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createCopilotHonoHandler } from \"@copilotkit/runtime/v2/hono\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst app = new Hono();\n\n// Your existing routes\napp.get(\"/\", (c) => c.json({ status: \"ok\" }));\napp.get(\"/health\", (c) => c.json({ status: \"healthy\" }));\n\n// Mount CopilotKit as a sub-app via app.route()\napp.route(\"/\", createCopilotHonoHandler({ runtime, basePath: \"/api/copilotkit\" }));\n\nserve({ fetch: app.fetch, port: 4000 }, () => {\n  console.log(\"Listening at http://localhost:4000\");\n});"
  },
  {
    "section": "Elysia (Bun)",
    "tab": "",
    "title": "",
    "language": "text",
    "code": "bun add elysia"
  },
  {
    "section": "Elysia (Bun)",
    "tab": "Multi-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { Elysia } from \"elysia\";\nimport { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Create a Fetch handler — Elysia passes the raw Request through\nconst handler = createCopilotRuntimeHandler({ runtime, cors: true });\n\nnew Elysia()\n  .all(\"/api/copilotkit/*\", ({ request }) => handler(request))\n  .listen(4000);"
  },
  {
    "section": "Elysia (Bun)",
    "tab": "Single-route",
    "title": "server.ts",
    "language": "ts",
    "code": "import { Elysia } from \"elysia\";\nimport { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\n// Single-route: one POST endpoint, no wildcard needed\nconst handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  mode: \"single-route\",\n  cors: true,\n});\n\nnew Elysia()\n  .post(\"/api/copilotkit\", ({ request }) => handler(request))\n  .listen(4000);"
  },
  {
    "section": "Elysia (Bun)",
    "tab": "Existing server",
    "title": "server.ts",
    "language": "ts",
    "code": "import { Elysia } from \"elysia\";\nimport { CopilotRuntime, createCopilotRuntimeHandler, BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst runtime = new CopilotRuntime({\n  agents: {\n    default: new BuiltInAgent({ model: \"openai/gpt-6-luna\" }),\n  },\n});\n\nconst handler = createCopilotRuntimeHandler({ runtime, cors: true });\n\nnew Elysia()\n  // Your existing routes\n  .get(\"/\", () => ({ status: \"ok\" }))\n  .get(\"/health\", () => ({ status: \"healthy\" }))\n  // Mount CopilotKit\n  .all(\"/api/copilotkit/*\", ({ request }) => handler(request))\n  .listen(4000);"
  },
  {
    "section": "Lifecycle Hooks",
    "tab": "",
    "title": "",
    "language": "ts",
    "code": "const handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  hooks: {\n    // Before routing — auth, correlation IDs\n    onRequest: async ({ request, path, runtime }) => {\n      const token = request.headers.get(\"authorization\");\n      if (!token) {\n        throw new Response(\"Unauthorized\", { status: 401 });\n      }\n    },\n\n    // After routing — route-specific authorization\n    onBeforeHandler: async ({ request, route }) => {\n      if (\"agentId\" in route) {\n        console.log(`Handling ${route.method} for agent ${route.agentId}`);\n      }\n    },\n\n    // After handler — modify response headers\n    onResponse: async ({ response, request }) => {\n      const headers = new Headers(response.headers);\n      headers.set(\"x-request-id\", crypto.randomUUID());\n      return new Response(response.body, {\n        status: response.status,\n        headers,\n      });\n    },\n\n    // On error — custom error responses\n    onError: async ({ error, request }) => {\n      console.error(\"Handler error:\", error);\n    },\n  },\n});"
  },
  {
    "section": "CORS Configuration",
    "tab": "",
    "title": "",
    "language": "ts",
    "code": "const handler = createCopilotRuntimeHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: {\n    origin: \"https://myapp.com\",\n    credentials: true,\n  },\n});"
  },
  {
    "section": "CORS Configuration",
    "tab": "",
    "title": "",
    "language": "ts",
    "code": "createCopilotExpressHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: {\n    origin: \"https://myapp.com\",\n    credentials: true,\n  },\n});"
  },
  {
    "section": "CORS Configuration",
    "tab": "",
    "title": "",
    "language": "ts",
    "code": "createCopilotHonoHandler({\n  runtime,\n  basePath: \"/api/copilotkit\",\n  cors: {\n    origin: \"https://myapp.com\",\n    credentials: true,\n  },\n});"
  },
  {
    "section": "Connecting Your Frontend",
    "tab": "",
    "title": "",
    "language": "tsx",
    "code": "<CopilotKit runtimeUrl=\"http://localhost:4000/api/copilotkit\">\n  <YourApp />\n</CopilotKit>"
  },
  {
    "section": "Connecting Your Frontend",
    "tab": "",
    "title": "",
    "language": "tsx",
    "code": "<CopilotKit runtimeUrl=\"/api/copilotkit\">\n  <YourApp />\n</CopilotKit>"
  }
];
