# Etape 1 : installation des dependances de production
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Etape 2 : image finale minimale
FROM node:22-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY src ./src

# Utilisateur non root (node est deja cree dans l image officielle)
USER node

EXPOSE 3000

# Controle de sante : l API doit repondre 200 sur /users/1
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/users/1 > /dev/null 2>&1 || exit 1

CMD ["node", "src/server.js"]
