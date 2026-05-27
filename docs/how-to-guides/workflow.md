# Workflow
 
A guide to branching, committing, and creating merge requests.
 
---
 
## Branch naming
 
| Prefix | Use case |
|--------|----------|
| `feature/` | New functionality |
| `fix/` | Bug fixes |
| `chore/` | Maintenance |
| `docs/` | Documentation |
 
Examples: `feature/user-auth`, `fix/login-crash`
 
---
 
## Commit messages
 
Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:
 
| Prefix | Use case |
|--------|----------|
| `feat:` | New functionality |
| `fix:` | Bug fix |
| `chore:` | Maintenance |
| `docs:` | Documentation |
 
Example: `git commit -m "feat: add burnout score calculation"`
 
---
 
## Creating a branch
 
Always branch off from an up-to-date `main`:
 
```bash
git checkout main
git pull origin main
git checkout -b feature/your-branch-name
```
 
---
 
## Pushing and creating a Merge Request
 
```bash
git add .
git commit -m "feat: short description"
git push -u origin feature/your-branch-name
```
 
Then go to [GitLab](https://git.chas-lab.dev/chas-challenge-2026/grupp-14/14-olives) and create a Merge Request. Assign a reviewer - the pipeline must be green and the code approved before merging.
 
---
 
## Tips
 
- Prefer 10 small commits over 1 large one.
- Run `git pull origin main` often to stay in sync.
- Never commit `.env` files - `.gitignore` is there for a reason.
