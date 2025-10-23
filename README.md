# Reservation System

A small Express + TypeScript service to manage bookings for events. The project uses:

- TypeORM for DB access
- Joi for request validation
- joi-to-swagger to generate OpenAPI schemas from Joi validators
- swagger-ui-express to host the API docs
- Jest

This README covers setup, development, tests, database migrations, running in Docker, and troubleshooting.

## Requirements

- Node.js 18+ (or compatible)
- npm
- (Optional) Docker & Docker Compose

## Getting started (local)

1. Install dependencies

```powershell
npm install
```

2. Environment

Copy the example env file and edit values as needed:

```powershell
copy .env.example .env
# then edit .env with your preferred editor
```

Key env vars used by the app (see `.env.example`):

- `PORT` — the HTTP port (default 3000)
- `API_PREFIX` — path prefix for the API (default `/api`)
- `DB_HOST` — database host (default `localhost`)
- `DB_PORT` — database port (default `5432`)
- `DB_USER` — database username (default `postgres`)
- `DB_PASSWORD` — database password (default `postgres`)
- `DB_NAME` — database name (default `booking_db`)

Note: this project uses per-variable DB configuration (`DB_*`), the app currently reads the `DB_*` variables by default.

3. Build

```powershell
npm run build
```

4. Run (production build)

```powershell
npm start
```

The server will start on `http://localhost:<PORT>` and the API will be mounted under the `API_PREFIX` (default `http://localhost:3000/api`). The OpenAPI UI is available at `http://localhost:<PORT><API_PREFIX>/docs` (usually `http://localhost:3000/api/docs`).

## Development

Run with live reload using `nodemon`:

```powershell
npm run dev
```

This runs the app via `ts-node` and restarts on changes.

## Tests

Tests use Jest and run against an in-memory SQLite database. No external DB required.

Run tests:

```powershell
npm test
```

Watch mode:

```powershell
npm run test:watch
```

Coverage:

```powershell
npm run test:coverage
```

## Database migrations (TypeORM)

The project includes TypeORM migration scripts. Ensure `data-source.ts` at the project root (or `src/config/database.ts`) points to the correct database.

Common commands:

- Run migrations:

```powershell
npm run migration:run
```

- Revert last migration:

```powershell
npm run migration:revert
```

- Generate a migration (example name `AddWhatever`):

```powershell
npm run migration:generate ./migrations/AddWhatever
```

Notes:

- The TypeORM CLI expects a data source file which points to your configured `DataSource`. In this project, `src/config/database.ts` is used.

## Swagger / OpenAPI

This project generates the OpenAPI spec automatically from Joi validators using `joi-to-swagger` and serves it via `swagger-ui-express`.

- UI: `http://localhost:<PORT><API_PREFIX>/docs` (default: `http://localhost:3000/api/docs`)
- The spec is constructed at runtime from the Joi validation schemas (single source of truth for validation and docs).

If you change Joi validators, restart the server to refresh the published OpenAPI spec.

## Docker

Build and run using Docker:

```powershell
# build image
docker build -t booking-service:latest .

# run via docker-compose
docker-compose up --build
```

Edit `docker-compose.yml` to adjust services and environment variables (for example to provide a Postgres instance).

## Logging

The app uses `winston` for logging. See `src/utils/logger.ts` for configuration and log transport settings.

## Project layout

- `src/`
  - `app.ts` — express app setup (routes/middleware)
  - `server.ts` — server bootstrap
  - `config/` — configuration helpers (database)
  - `controllers/` — route controllers
  - `middleware/` — express middleware (validation, errors)
  - `repositories/` — DB access layer
  - `services/` — business logic
  - `routes/` — route registrations
  - `utils/` — helpers (errors, logger, swagger generator)
- `migrations/` — migration files
- `tests/` — Jest tests

## Common commands

- Install: `npm install`
- Build: `npm run build`
- Start (production): `npm start`
- Dev: `npm run dev`
- Test: `npm test`
- Generate migration: `npm run migration:generate`
- Run migrations: `npm run migration:run`

## Troubleshooting

- Build / TypeScript errors: run `npm run build` and follow compiler output. Make sure Node and TypeScript versions are supported.
- Database issues: verify `data-source.ts` / `src/config/database.ts` configuration.
- Swagger not updating: restart the server after changing Joi schemas.

