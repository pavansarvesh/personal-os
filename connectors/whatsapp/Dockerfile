FROM node:20-alpine

WORKDIR /app

RUN corepack enable

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY connectors/whatsapp/package.json ./connectors/whatsapp/package.json
COPY connectors/whatsapp/src ./connectors/whatsapp/src

RUN pnpm install --frozen-lockfile --filter whatsapp...

WORKDIR /app/connectors/whatsapp

CMD ["pnpm", "start"]