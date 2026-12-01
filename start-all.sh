#!/usr/bin/env bash
# HARNESS: starts every Built-in Agent + React server on its harness ports (QA-RULES §4: never 3000/8000).
#   8471 MCP reference server, Streamable HTTP (doc/source: 3001), stand-in for the MCP Servers page's placeholder hosts
#   8472 MCP reference server, SSE (doc/source: 3002)
#   3360 Next.js dev (doc: 3000); every Copilot Runtime route lives inside it (/api/copilotkit*)
# No agent process: BuiltInAgent runs inside the runtime. Keys: frontend/.env.local (OPENAI_API_KEY,
# CPK_INTELLIGENCE_API_KEY); see frontend/.env.example. A missing file starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs
(cd frontend && PORT=8471 npx -y @modelcontextprotocol/server-everything@2.1.0 streamableHttp > ../logs/mcp-8471.log 2>&1) &
(cd frontend && PORT=8472 npx -y @modelcontextprotocol/server-everything@2.1.0 sse > ../logs/mcp-8472.log 2>&1) &
(cd frontend && NODE_OPTIONS=--max-old-space-size=4096 npx next dev --port 3360 > ../logs/next-3360.log 2>&1) &
wait
