#!/bin/sh
# Serves the production build and measures Core Web Vitals with k6 (needs the k6 binary).
set -e
pnpm exec vite preview --port 4173 --strictPort &
SERVER=$!
trap 'kill $SERVER' EXIT
until curl -sf http://localhost:4173 >/dev/null; do sleep 0.5; done
k6 run --summary-export=k6-summary.json test/perf/web-vitals.js
