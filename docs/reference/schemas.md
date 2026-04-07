# User Schemas

Technical description of request/response schemas in the users module.

## Overview

Schemas define the expected structure and validation rules for user-related API endpoints.

- Location: `backend/src/modules/users/schemas.ts`
- Uses Fastify's schema validation for endpoints (create, update, get, delete).
- Ensures request bodies and parameters conform to expected types and formats.

## Main Schemas

- `createUserSchema`: Requires `username` and `email` with validation for string length and email format.
- `getUserByIdSchema`, `updateUserSchema`, `deleteUserSchema`: Validate parameters and request bodies for user operations.

## Troubleshooting

- If requests are rejected, check that the request matches the schema (required fields, types, formats).
- Look for typos or missing properties in schema definitions.

## FAQ

- **Why use schemas?**
  To validate incoming data and provide clear API contracts.

## References

- [Fastify Schema Validation](https://www.fastify.io/docs/latest/Reference/Validation-and-Serialization/)
