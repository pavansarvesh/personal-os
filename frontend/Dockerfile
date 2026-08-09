FROM node:22-alpine AS deps

WORKDIR /app

RUN npm install -g pnpm@11

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY frontend/package.json ./frontend/package.json

RUN pnpm install --frozen-lockfile --filter frontend

FROM node:22-alpine AS build

WORKDIR /app

RUN npm install -g pnpm@11

COPY --from=deps /app/node_modules ./node_modules

COPY . .

RUN pnpm --filter frontend build

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=build /app/frontend/.next/standalone ./
COPY --from=build /app/frontend/.next/static ./frontend/.next/static
COPY --from=build /app/frontend/public ./frontend/public

EXPOSE 3000

CMD ["node", "frontend/server.js"]
