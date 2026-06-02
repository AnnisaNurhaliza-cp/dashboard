# BrightSpeak English Academy Frontend

BrightSpeak English Academy app built with Next.js, Tailwind CSS, shadcn-style UI components, API route handlers, Drizzle ORM, Better Auth, and PostgreSQL.

## Run Locally on Windows

Use one of these commands from this folder:

```cmd
start-local.cmd
```

or:

```cmd
npm.cmd run dev
```

Then open:

```txt
http://localhost:3000
```

Do not use `npm run dev` in Windows PowerShell if script execution is disabled, because it calls `npm.ps1` and can fail with `running scripts is disabled on this system`.

## Build Check

```cmd
npm.cmd run build
```

Laragon is not required for this frontend. Use Laragon only when you later add the Laravel/MySQL backend.

## Local Backend

Create `.env.local` from `.env.example` if you want to customize secrets:

```cmd
copy .env.example .env.local
```

The app defaults to:

```txt
DATABASE_URL=postgres://brightspeak:brightspeak@localhost:55432/brightspeak
BETTER_AUTH_URL=http://localhost:3000
```

Start the bundled Postgres container first:

```cmd
docker compose up -d
```

Then run migrations and seed data:

```cmd
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run db:seed
```

Drizzle Studio:

```cmd
npm.cmd run db:studio
```

Public API routes:

```txt
GET  /api/programs
GET  /api/schedules
POST /api/registrations
```

Auth routes are handled by Better Auth:

```txt
POST /api/auth/sign-up/email
POST /api/auth/sign-in/email
POST /api/auth/sign-out
GET  /api/auth/get-session
```

Admin routes require a Better Auth session. If `ADMIN_EMAIL` is set, only that email can access them:

```txt
GET   /api/admin/registrations
PATCH /api/admin/registrations/:id
```

Admin UI:

```txt
http://localhost:3000/admin
```

Use the sign-up tab once to create `ADMIN_EMAIL`, then sign in with that account. The dashboard reads registrations through the protected admin API and can update each registration status.
