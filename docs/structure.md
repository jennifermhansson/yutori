# Project Structure

The following diagram shows the main structure of this project:

```
├── backend
│   ├── db
│   │   ├── migrations
│   │   └── seed
│   ├── dist
│   ├── scripts
│   └── src
│       ├── auth
│       ├── errors
│       ├── modules
│       │   ├── entries
│       │   └── users
│       ├── plugins
│       └── utils
├── docs
│   ├── documentation-guide
│   ├── explanation
│   ├── how-to-guides
│   ├── reference
│   └── tutorials
├── frontend
│   ├── cypress
│   │   ├── e2e
│   │   ├── fixtures
│   │   ├── screenshots
│   │   └── support
│   ├── dist
│   │   └── assets
│   ├── public
│   └── src
│       ├── api
│       ├── assets
│       ├── components
│       │   ├── auth
│       │   └── ui
│       ├── data
│       ├── features
│       │   ├── daily-check-in
│       │   │   ├── components
│       │   │   ├── constants
│       │   │   ├── hooks
│       │   │   ├── types
│       │   │   └── utils
│       │   ├── insights
│       │   │   ├── components
│       │   │   ├── constants
│       │   │   ├── types
│       │   │   └── utils
│       │   ├── reports
│       │   │   ├── components
│       │   │   ├── hooks
│       │   │   ├── types
│       │   │   └── utils
│       │   └── wizard
│       │       └── components
│       ├── hooks
│       ├── pages
│       └── styles
├── k8s
│   ├── backend
│   ├── db
│   ├── frontend
│   └── monitoring
└── scripts
```

## Folder Descriptions

- **backend/**: Contains the backend source code and configuration.
- **docs/**: Project documentation, guides, and references.
- **docker-compose.yml**: Docker configuration for the project.
- **frontend/**: Contains the fronend source code and presentation of the app.
- **k8s/**: Contains configuration of kubernetes.
