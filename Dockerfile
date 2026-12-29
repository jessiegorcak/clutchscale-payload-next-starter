# ClutchScale Payload CMS 3 + Next.js + PostgreSQL — production image (Railway, Fly.io, Render, Docker)
FROM node:22-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

FROM base AS deps
COPY package.json package-lock.json .npmrc ./
RUN npm ci

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=builder /app ./
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs && mkdir -p media && chown -R nextjs:nodejs /app
USER nextjs
EXPOSE 3000
ENV PORT=3000
# Production boot applies committed Payload migrations automatically (prodMigrations).
CMD ["npm", "run", "start"]
