# Marketplace Brasil–China — Full Stack (Docker + Cloud-ready)

## Rodar local com Docker
```bash
cd infra
docker compose up --build -d
docker compose exec api npm run prisma:seed
```
Acesse: Web http://localhost:3000 — API http://localhost:4000

## Subir na Nuvem (resumo)
- API + Postgres: Railway
  - Root: apps/api
  - Build: npm ci && npx prisma generate && npm run build
  - Start: npx prisma migrate deploy && node dist/main.js
  - ENV: DATABASE_URL (do Postgres), NODE_ENV=production
- Front: Vercel
  - Root: apps/web
  - ENV: NEXT_PUBLIC_API_URL = URL pública da sua API
