# Expense Tracker Backend

NestJS backend scaffold for an Expense Tracker project with JWT authentication, refresh tokens, PostgreSQL, TypeORM, Jest, and a clean module layout.

## Stack

- NestJS
- PostgreSQL
- TypeORM
- JWT access and refresh tokens
- Jest unit testing

## Project Structure

```text
src/
  app.module.ts
  main.ts
  config/
    env.validation.ts
    typeorm.config.ts
  common/
    decorators/
    guards/
    strategies/
  modules/
    auth/
      application/
      entities/
      dto/
      presentation/
    expenses/
      application/
      entities/
      dto/
      presentation/
    dashboard/
      application/
      dto/
      presentation/
test/
```

## Installation

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Create the PostgreSQL database named in `DATABASE_NAME`.

4. Start the development server:

```bash
npm run start:dev
```

## Test Commands

```bash
npm test
npm run test:watch
npm run test:cov
```

## Auth Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

## Expense Endpoints

- `POST /api/expenses`
- `GET /api/expenses`
- `DELETE /api/expenses/:id`

### Expense Filters

Use query parameters on `GET /api/expenses` to filter results.

Example:

```bash
GET /api/expenses?category=Food&startDate=2026-03-01&endDate=2026-03-31
```

- `category`: returns only expenses from that category
- `startDate`: returns expenses on or after this date
- `endDate`: returns expenses on or before this date

## Dashboard Endpoint

- `GET /api/dashboard/summary`
