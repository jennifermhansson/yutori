# Pipeline & Deployment
 
Every push to the repository triggers a GitLab CI pipeline.
 
---
 
## Stages
 
| Stage | Jobs | Runs on |
|-------|------|---------|
| `lint` | Lint frontend & backend, YAML lint | All pushes |
| `build_validation` | TypeScript check | All pushes |
| `build` | Build and push Docker images | All pushes |
| `test` | Unit tests (Vitest) | All pushes |
| `deploy` | Deploy to Kubernetes | MR + main |
| `e2e` | Cypress tests | MR only |
| `cleanup` | stop_review | Manual (MR only) |
 
---
 
## Environments
 
| Branch | Environment | URL |
|--------|-------------|-----|
| `main` | Production | [yutori.cc.k3s.chas-lab.dev](https://yutori.cc.k3s.chas-lab.dev) |
| MR | Preview | `https://<sha>-yutori.cc.k3s.chas-lab.dev` |
 
Preview environments are created automatically on every MR and torn down manually via the **stop_review** job in the pipeline once the MR is merged.
 
---
 
## Stack naming
 
The Kubernetes resource names are derived from the branch:
 
- `main` → `main-14-olives-*`
- MR → `mr-14-olives-<branch-slug>-*`
---
 
## Secrets and variables
 
All secrets are stored as GitLab CI variables (Settings → CI/CD → Variables). They are never committed to the repository.
 
Key variables:
 
| Variable | Description |
|----------|-------------|
| `KUBECONFIG_B64` | Base64-encoded kubeconfig for the k3s cluster |
| `POSTGRES_USER/PWD/DB` | Database credentials |
| `CYPRESS_USERNAME/PASSWORD` | Test user credentials for E2E |
 
