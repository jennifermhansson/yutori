# Running and Developing with Docker

## Table of Contents
- [Running and Developing with Docker](#running-and-developing-with-docker)
  - [Table of Contents](#table-of-contents)
  - [Terminology](#terminology)
  - [Feature Details](#feature-details)
    - [Starting and Stopping](#starting-and-stopping)
    - [Command Reference](#command-reference)
  - [Troubleshooting](#troubleshooting)
  - [FAQ](#faq)
  - [References](#references)

---

## Terminology

- **Docker Compose** — A tool for defining and running multi-container applications using a YAML config file.
- **Container** — An isolated environment in which the application runs.
- **Image** — A snapshot used to create a container. Rebuilt when dependencies or the Dockerfile change.
- **Bun** — A JavaScript runtime with script aliases for the Docker Compose commands below. Use these if you prefer working from the `backend` directory.

---

## Feature Details

### Starting and Stopping

There are two ways to run the project in Docker — use whichever suits your workflow. Both do the same thing.

| | Docker Compose (project root) | Bun (from `backend/`) |
|---|---|---|
| Start & build | `docker compose up --build` | `bun docker-up` |
| Stop & remove | `docker compose down` | `bun docker-down` |
| Quick stop | `docker compose stop` | `bun docker-stop` |
| Quick start | `docker compose start` | `bun docker-start` |

Once running, the backend is available at [http://localhost:3000](http://localhost:3000).

### Command Reference

**Start & build** — Use this as your default. Rebuilds images and starts all containers so your environment reflects any recent changes.

**Stop & remove** — Stops and removes containers, networks, and volumes for a clean slate. Use this when switching branches or troubleshooting.

**Quick stop/start** — Faster, but skips rebuilding. Use this only when you haven't changed dependencies or the Dockerfile.

---

## Troubleshooting

- **Stale dependencies or Dockerfile changes** — Always use start & build (`--build` / `bun docker-up`) to pick up changes.
- **Broken environment** — Run stop & remove, then start & build again for a clean state.
- **Wrong directory** — Docker Compose commands must be run from the project root; Bun scripts from `backend/`.

---

## FAQ

**Do I need to rebuild on every code change?**
No — only when dependencies or the Dockerfile change. For code-only changes, a quick restart is enough.

**Why isn't the backend available at http://localhost:3000?**
Check that the container is running (`docker ps`) and that the port is correctly set in `docker-compose.yml`.

**Can I run Bun scripts from outside the `backend` directory?**
No — Bun scripts require a `package.json` in the working directory.

---

## References

- [Docker Compose documentation](https://docs.docker.com/compose/)
- [Bun documentation](https://bun.sh/docs/cli/run)
- [Project README](../../README.md)