#!/usr/bin/env bash
set -euo pipefail
export ADMIN_PASSWORD=kino-test-only-password RESEND_API_KEY=re_dummy_test_only NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:3999 NEXT_PUBLIC_SUPABASE_ANON_KEY=local-test-only NEXT_TELEMETRY_DISABLED=1
export TEST_BASE_URL=http://127.0.0.1:3100
npm run dev -- --hostname 127.0.0.1 --port 3100 --webpack > kino-test-server.log 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
ready=0
for i in $(seq 1 90); do
  if ! kill -0 "$server" 2>/dev/null; then cat kino-test-server.log; exit 1; fi
  if curl --max-time 10 -s -o /dev/null "$TEST_BASE_URL/api/send-email"; then ready=1; break; fi
  sleep 1
done
if [[ "$ready" != 1 ]]; then cat kino-test-server.log; exit 1; fi
node --test tests/api.test.mjs
node --test tests/e2e.test.mjs
