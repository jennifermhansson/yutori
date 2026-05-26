# Getting Started

A short guide to run the project locally for the first time.

## Table of Contents
- [Getting Started](#getting-started)
  - [Table of Contents](#table-of-contents)
  - [Prerequisites](#prerequisites)
  - [Clone the Repository](#clone-the-repository)
  - [Local Setup](#local-setup)
  - [Verify the App is running](#verify-the-app-is-running)
  - [Stop the project](#stop-the-project)
  - [References](#references)

---

## Prerequisites

- [Docker Desktop](https://docs.docker.com/desktop/) (Windows/macOS) or [Docker Engine](https://docs.docker.com/engine/) (Linux)
- Git installed
- Access to the repository

---

## Clone the Repository

SSH:

```bash
git clone git@git.chas-lab.dev:chas-challenge-2026/grupp-14/14-olives.git
cd 14-olives
```

HTTPS:

```bash
git clone https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives.git
cd 14-olives
```
> SSH requires an SSH key added to your GitLab account.




## Local Setup

Docker Compose reads environment variables from the root `.env` file.

1. Copy the example file:

```bash
cp .env.example .env
```

2. Start the project:

```bash
docker compose up --build
# add ’-d’ for detached
```

## Verify the App is running

Open this URL after the containers start: http://localhost:5173 (frontend)



## Stop the project

```bash
docker compose down
```

To remove the database volume too:
```bash
docker compose down -v
```

## References

- [Run in Docker](../how-to-guides/run-in-docker.md)
- [API Reference](../reference/api.md)
- [Docker Desktop](https://docs.docker.com/desktop/)
- [Docker Engine](https://docs.docker.com/engine/)