# Database

The Postgres database is deployed as a separate stack in Portainer and shared between all stacks via the `shared-db` overlay network.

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

## Heads up

All review stacks share this database. Be careful with:
- Destructive migrations (dropping tables/columns affects everyone)
- Test data: use clearly fake data, others may see it
- Don't truncate or wipe tables without checking with the team first
