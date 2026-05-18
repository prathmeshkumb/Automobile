# Backend

This folder contains the Node.js + MongoDB backend.

## Setup

1. Copy `.env.example` to `.env` and fill `MONGODB_URI`.
2. Install deps:

```bash
cd backend
npm install
```

## Run

```bash
npm run dev
```

Health check: `GET /health`

## Spare Parts API

- `POST /api/spareparts` (admin, multipart/form-data)
- `GET /api/spareparts`
- `GET /api/spareparts/:id`
- `PUT /api/spareparts/:id` (admin, multipart/form-data)
- `DELETE /api/spareparts/:id` (admin)

## Auth

- Register admin: `POST /api/auth/register`
- Login: `POST /api/auth/login`

Set `JWT_SECRET` in `.env`.

## Seed Admin

Set `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` in `.env`, then run:

```bash
npm run seed:admin
```
