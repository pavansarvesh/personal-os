FROM node:22-alpine

WORKDIR /app

RUN npm install -g pnpm@11

COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY frontend/package.json ./frontend/package.json
COPY connectors/whatsapp/package.json ./connectors/whatsapp/package.json
COPY connectors/whatsapp/src ./connectors/whatsapp/src

RUN pnpm install --frozen-lockfile --filter whatsapp

WORKDIR /app/connectors/whatsapp

CMD ["pnpm", "start"]