# Project Structure

The following diagram shows the main structure of this project:

```
.
├── .env.example
├── .gitignore
├── README.md
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── db.ts
│       ├── index.ts
│       ├── types.ts
│       ├── errors/
│       └── modules/
├── docs/
│   ├── documentation-guide/
│   ├── explanation/
│   ├── how-to-guides/
│   ├── reference/
│   └── tutorials/
```

## Folder Descriptions

- **backend/**: Contains the backend source code and configuration.
- **docs/**: Project documentation, guides, and references.
- **docker-compose.yml**: Docker configuration for the project.

See each subfolder’s README for more details.
