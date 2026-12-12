#!/bin/sh
set -eu

DB_PATH="${ZHILAN_DB_PATH:-/tmp/zhilan.db}"
mkdir -p "$(dirname "$DB_PATH")"

if [ ! -f "$DB_PATH" ]; then
  cp /app/seed/zhilan.db "$DB_PATH"
fi

export DATABASE_URL="${DATABASE_URL:-sqlite:////tmp/zhilan.db}"
export NEWS_SCHEDULER_ENABLED="${NEWS_SCHEDULER_ENABLED:-false}"
export BACKEND_INTERNAL_URL="${BACKEND_INTERNAL_URL:-http://127.0.0.1:8000/api/v1}"

uvicorn app.main:app --app-dir /app/backend --host 127.0.0.1 --port 8000 &
backend_pid=$!

cleanup() {
  kill "$backend_pid" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

attempt=0
until curl --fail --silent --show-error http://127.0.0.1:8000/api/v1/health >/dev/null; do
  attempt=$((attempt + 1))
  if [ "$attempt" -ge 30 ]; then
    echo "backend failed health check" >&2
    exit 1
  fi
  sleep 1
done

cd /app/frontend
node server.js
