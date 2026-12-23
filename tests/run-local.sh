#!/usr/bin/env bash
set -euo pipefail
export ADMIN_PASSWORD=kino-local-test-only-password NEXT_TELEMETRY_DISABLED=1
export TEST_BASE_URL=http://127.0.0.1:3100
tmp="$(mktemp -d)"
export KINO_DB_PATH="$tmp/booking.sqlite"
node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3100 > kino-test-server.log 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true; rm -rf "$tmp"' EXIT
for i in $(seq 1 60); do
 if curl --max-time 2 -s -o /dev/null "$TEST_BASE_URL"; then break; fi
 if ! kill -0 "$server" 2>/dev/null; then cat kino-test-server.log; exit 1; fi
 sleep 1
done
node --test tests/api.test.mjs
node --test tests/e2e.test.mjs
