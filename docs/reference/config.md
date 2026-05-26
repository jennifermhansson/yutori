# Configuration Reference

This document lists the environment variables used by Docker Compose and the backend, database, and frontend services.

## Environment Variables

| Variable               | Used by  | Required | Description                         | Example                             |
| ---------------------- | -------- | -------: | ----------------------------------- | ----------------------------------- |
| `DATABASE_URL`         | Backend  |      Yes | PostgreSQL connection string        | `postgres://dev:dev@db:5432/olives` |
| `CLIENT_ORIGIN`        | Backend  |      Yes | Allowed frontend origin for CORS    | `http://localhost:5173`             |
| `AUTH0_DOMAIN`         | Backend  |      Yes | Auth0 tenant domain                 | `your-domain.eu.auth0.com`          |
| `AUTH0_AUDIENCE`       | Backend  |      Yes | Auth0 API audience                  | `https://api.example.com`           |
| `PORT`                 | Backend  |       No | API port, defaults to `3000`        | `3000`                              |
| `POSTGRES_DB`          | Database |      Yes | PostgreSQL database name            | `olives`                            |
| `POSTGRES_USER`        | Database |      Yes | PostgreSQL username                 | `dev`                               |
| `POSTGRES_PASSWORD`    | Database |      Yes | PostgreSQL password                 | `dev`                               |
| `VITE_AUTH0_DOMAIN`    | Frontend |      Yes | Auth0 domain for the client app     | `your-domain.eu.auth0.com`          |
| `VITE_AUTH0_CLIENT_ID` | Frontend |      Yes | Auth0 SPA client id                 | `abc123`                            |
| `VITE_API_BASE_URL`    | Frontend |      Yes | Backend base URL used by the client | `http://localhost:3000`             |

## Notes

- Docker Compose reads these values from the root `.env` file.
- The backend does not load a separate `backend/.env` file inside the container.
- If `DATABASE_URL` is missing or wrong, the backend will fail to connect at startup.