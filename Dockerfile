FROM node:22-alpine AS frontend-deps

WORKDIR /app/frontend

RUN corepack enable && corepack prepare pnpm@11.23.0 --activate

COPY frontend/package.json frontend/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY frontend/ ./
RUN pnpm build


FROM node:22-alpine AS runtime

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    NEXT_PUBLIC_API_BASE_URL=/api/backend \
    BACKEND_INTERNAL_URL=http://127.0.0.1:8000/api/v1 \
    DATABASE_URL=sqlite:////tmp/zhilan.db \
    ZHILAN_DB_PATH=/tmp/zhilan.db \
    NEWS_SOURCE_CONFIG=/app/backend/app/config/news_sources.yaml \
    NEWS_SCHEDULER_ENABLED=false \
    API_CORS_ORIGINS=http://127.0.0.1:3000 \
    HOSTNAME=0.0.0.0 \
    PORT=3000

RUN apk add --no-cache ca-certificates curl python3 py3-pip

WORKDIR /app

COPY backend/ /app/backend/
RUN python3 -m pip install --no-cache-dir --break-system-packages /app/backend

COPY --from=frontend-deps /app/frontend/.next/standalone /app/frontend
COPY --from=frontend-deps /app/frontend/.next/static /app/frontend/.next/static
COPY --from=frontend-deps /app/frontend/public /app/frontend/public

COPY deploy/seed/zhilan.db /app/seed/zhilan.db
COPY deploy/start.sh /app/start.sh
RUN chmod 0555 /app/start.sh \
    && chown -R 10001:10001 /app

USER 10001:10001

EXPOSE 3000

CMD ["/app/start.sh"]
