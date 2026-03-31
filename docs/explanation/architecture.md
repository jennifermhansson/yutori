# Architecture Decision Record

This document explains the key architectural decisions made in this project.

## Centralized Error Handling
- All errors bubble up to `src/index.ts` unless there are documented exceptions.
- Fastify's `setErrorHandler` is used for consistent error responses.

## Modular Structure
- Backend modules are organized by feature (e.g., users, auth).
- Each module has its own controller, service, repository, and route.

## Dockerized Development
- All development is intended to happen inside Docker containers for consistency.

## See Also
- [How to Implement Error Handling](../how-to-guides/error-handling.md)
- [API Reference](../reference/api.md)
