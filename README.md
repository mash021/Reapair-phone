# Reapair-phone

Phone repair booking platform — Next.js frontend, Laravel API, PostgreSQL.

## Run locally (Docker)

```bash
docker compose up -d
```

- Frontend: http://localhost:3000  
- API: http://localhost:8080  
- Mailpit: http://localhost:8025  

Copy env files from examples before first run:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Seed the database (inside the PHP container):

```bash
docker compose exec backend-php php artisan migrate --force
docker compose exec backend-php php artisan db:seed --force
```
