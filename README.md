# Eywa Monorepo

This repository now hosts both the customer-facing frontend (Next.js) and a
lightweight FastAPI backend.

## Structure

- `frontend/` – Next.js 16 app (Tailwind CSS 4) that contains all UI routes.
- `backend/` – FastAPI service exposing health/info endpoints to extend later.

## Frontend

```bash
cd frontend
npm install
# указать адрес API (по умолчанию http://localhost:8000)
cp .env.example .env.local
npm run dev
```

Frontend ожидает работающий бекенд и читает базовый URL из `NEXT_PUBLIC_API_URL`.

## Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
alembic upgrade head   # создаёт таблицы в Postgres
uvicorn app.main:app --reload
```

Feel free to expand each side independently as requirements evolve.

