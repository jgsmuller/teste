FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY prisma ./prisma
RUN npx prisma generate
COPY . .
RUN npm run build
EXPOSE 4000
CMD sh -c "npx prisma migrate deploy && node dist/main.js"
