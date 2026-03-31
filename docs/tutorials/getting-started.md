# Getting Started

## Table of Contents
- [Getting Started](#getting-started)
  - [Table of Contents](#table-of-contents)
  - [Prerequisites](#prerequisites)
  - [Feature Details](#feature-details)
    - [Cloning the Repository](#cloning-the-repository)
    - [Running the Project](#running-the-project)
    - [Git Workflow](#git-workflow)
      - [Starting a new branch](#starting-a-new-branch)
      - [Branch naming](#branch-naming)
      - [Committing](#committing)
      - [Pushing and opening a merge request](#pushing-and-opening-a-merge-request)
  - [References](#references)

---

## Prerequisites

- [Docker Desktop](https://docs.docker.com/desktop/) (Windows/macOS) or [Docker Engine](https://docs.docker.com/engine/) (Linux)
- Access to the project repository
- Git installed

---

## Feature Details

### Cloning the Repository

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

---

### Running the Project

```bash
cp .env.example .env
docker compose up --build
```

The backend will be available at [http://localhost:3000](http://localhost:3000). See [Run in Docker](../how-to-guides/run-in-docker.md) for the full command reference.

---

### Git Workflow

#### Starting a new branch

Always sync with `main` before branching:

```bash
git checkout main
git pull origin main
git checkout -b <branch-name>
```

#### Branch naming

| Prefix | Use for |
|---|---|
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `chore/` | Maintenance |
| `docs/` | Documentation |

Example: `feature/user-auth`, `fix/login-crash`

#### Committing

```bash
git add .
git commit -m "type: short description"
```

| Prefix | Use for |
|---|---|
| `feat:` | New functionality |
| `fix:` | Bug fixes |
| `chore:` | Maintenance |
| `docs:` | Documentation |

Example: `feat: add user authentication`

Prefer several small commits over one large one. Pull from `main` often to stay in sync.

#### Pushing and opening a merge request

```bash
git push -u origin <branch-name>
```

Then open a merge request at the [repository](https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives), assign a reviewer, and merge once the pipeline is green and the code is approved.

---

## References

- [Run in Docker](../how-to-guides/run-in-docker.md)
- [API Reference](../reference/api.md)
- [Docker Desktop](https://docs.docker.com/desktop/)
- [Docker Engine](https://docs.docker.com/engine/)