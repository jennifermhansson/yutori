# Database

The Postgres database is deployed as a separate stack in Portainer and shared between all review stacks via the `shared-db` overlay network.

The compose file lives in `infra/docker-compose.db.yml` for reference, but is **not** deployed via CI/CD.

## Accessing the database

### Adminer (web UI)
`https://olives-adminer.doe25.swarm.chas-lab.dev`

- System: PostgreSQL
- Server: `db`
- Credentials: ask the DevOps lead

## Migrations

- **Production**: runs automatically on backend startup
- **Local dev**: run manually with `bun run migrate:up`
