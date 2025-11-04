# Node.js Express Starter

A clean, production-leaning starter for building REST APIs with **Node.js + Express**.

## Features

- Express 4 with structured app/server split
- Healthcheck endpoint (`/health`)
- In-memory TODOs CRUD (`/api/todos`) with **Joi** validation
- **Pino** structured logging
- **CORS** enabled
- **Jest** + **Supertest** for tests
- **ESLint** + **Prettier** for code quality
- **Dockerfile** for containerization
- **GitHub Actions** CI (lint + test)
- `.env` support via **dotenv**

## Quickstart

```bash
npm install
cp .env.example .env
npm run dev
```

Visit: http://localhost:3000/health

### Run tests
```bash
npm test
```

### Build & run with Docker
```bash
docker build -t nodejs-express-starter .
docker run -p 3000:3000 --env-file .env nodejs-express-starter
```

## API

- `GET /health` — liveness & readiness
- `GET /api/todos` — list todos
- `POST /api/todos` — create `{ title: string, done?: boolean }`
- `GET /api/todos/:id` — read
- `PUT /api/todos/:id` — update
- `DELETE /api/todos/:id` — delete

All endpoints return JSON.

## Project Structure

```
src/
  app.js
  server.js
  logger.js
  middleware/
    errorHandler.js
  routes/
    health.js
    todos.js
  validators/
    todo.js
tests/
  health.test.js
  todos.test.js
```

## License
MIT
