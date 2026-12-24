# Stage 1: Build React + Vite frontend
FROM node:22-alpine AS frontend-builder
WORKDIR /build

COPY package.json package-lock.json ./
RUN npm ci

COPY index.html vite.config.js ./
COPY public ./public
COPY src ./src
RUN npm run build

# Stage 2: Serve static frontend + PHP 8.3 API on Railway
FROM php:8.3-cli-alpine
WORKDIR /app

COPY --from=frontend-builder /build/dist /app/public_html
COPY api /app/public_html/api
COPY router.php /app/router.php

RUN mkdir -p /app/public_html/api/storage && chmod -R 775 /app/public_html/api/storage

EXPOSE 8080

CMD ["sh", "-c", "php -S 0.0.0.0:${PORT:-8080} -t /app/public_html /app/router.php"]
