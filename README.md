# Varca Tech Agency Website

Marketing website dan admin panel untuk Varca Tech Agency.

## Requirements

- Node.js 20.9+
- npm
- NeonDB PostgreSQL connection string

## Setup

```bash
npm install
cp .env.example .env.local
```

Isi `.env.local`:

```bash
DATABASE_URL="postgres://..."
AUTH_SECRET="generate-dengan-openssl-rand-base64-32"
AUTH_URL="http://localhost:3000"
ADMIN_EMAIL="admin@varca.tech"
ADMIN_PASSWORD="ganti-password-ini"
```

## Development

```bash
npm run dev
```

Buka `http://localhost:3000`.

## Database

```bash
npm run db:push
npm run db:seed
```

## Build

```bash
npm run lint
npm run build
```
