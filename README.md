# Yutori — by 14 Olives
 
[![pipeline status](https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives/badges/main/pipeline.svg)](https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives/-/pipelines)
[![coverage report](https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives/badges/main/coverage.svg)](https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives/-/pipelines?ref=main)
 
Yutori is a burnout tracking tool that helps monitor stress and wellbeing through daily check-ins.
 
**Live:** [yutori.cc.k3s.chas-lab.dev](https://yutori.cc.k3s.chas-lab.dev)
 
/ Andryan, Anna, Jennifer, Juri, Leo, Moises, Philip, Viktor
 
---
 
## Getting started
 
Requires Docker and Git.
 
```bash
cp .env.example .env
docker compose up
```
 
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

→ [docs/how-to-guides/run-in-docker.md](docs/how-to-guides/run-in-docker.md)

---
 
## Workflow
 
→ [docs/how-to-guides/workflow.md](docs/how-to-guides/workflow.md)
 
---
 
## Pipeline & Deployment
 
Every push triggers a GitLab CI pipeline with lint, build, deploy and tests.
 
| Branch | Environment | URL |
|--------|-------------|-----|
| `main` | Production | [yutori.cc.k3s.chas-lab.dev](https://yutori.cc.k3s.chas-lab.dev) |
| MR | Preview | `https://<sha>-yutori.cc.k3s.chas-lab.dev` |
 
→ [docs/how-to-guides/pipeline.md](docs/how-to-guides/pipeline.md)
 
---
 
## Tests
 
Unit tests run on every push. E2E tests run against the live preview environment on MR.
 
```bash
npm run test:unit   # unit tests (Vitest)
npm run test:e2e    # E2E (Cypress) – requires app to be running
npm run test:all    # both
```
 
→ [docs/how-to-guides/testing.md](docs/how-to-guides/testing.md)
 
---
 
## Monitoring
 
Production is monitored via Prometheus and visualised in Grafana.
 
**Dashboard:** [grafana.cc.k3s.chas-lab.dev](https://grafana.cc.k3s.chas-lab.dev)
 
Alerts are sent to Mattermost when something goes wrong.
 
→ [docs/how-to-guides/monitoring.md](docs/how-to-guides/monitoring.md) 

---

For more information read the [documentation](./docs/)
