#!/usr/bin/env bash
# CI only: writes frontend/.env.local from the job's secrets (never logged). Called by the generated
# .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# Model is openai:gpt-6-luna only, so no other provider keys.
set -eu
: > frontend/.env.local
if [ -n "${OPENAI_API_KEY:-}" ]; then
  printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env.local
else
  echo "::warning::secret OPENAI_API_KEY is not set; the servers start, but every BuiltInAgent call fails"
fi
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env.local
else
  echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the Threads pages fail"
fi
