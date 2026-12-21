# --- Build stage ---
FROM node:22-alpine AS build

# Enable pnpm via Corepack
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copy dependency manifests first for better cache
COPY package.json pnpm-lock.yaml* ./

# Install deps without running scripts (source not copied yet)
RUN pnpm install --frozen-lockfile --ignore-scripts

# Copy source code
COPY . .

# Prepare Quasar and build PWA
RUN pnpm run postinstall
RUN pnpm run build -- -m pwa

# --- Production stage ---
FROM nginx:1.27-alpine AS production

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/pwa /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
