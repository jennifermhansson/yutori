# Error Handling

## Table of Contents
- [Error Handling](#error-handling)
  - [Table of Contents](#table-of-contents)
  - [Terminology](#terminology)
  - [Feature Details](#feature-details)
    - [Error Classes](#error-classes)
    - [Error Options](#error-options)
    - [Centralized Error Handler](#centralized-error-handler)
    - [Error Response Format](#error-response-format)
  - [FAQ](#faq)
  - [References](#references)

---

## Terminology

- **Custom error class** — A TypeScript class that extends `BaseError`, used to throw typed, structured errors (e.g. `DatabaseError`, `ValidationError`).
- `publicMessage` — The error message sent to the client. Safe for users to see.
- `message` — The internal error message used for logging. Never sent to the client.
- **Error handler** — A Fastify hook (`setErrorHandler`) that intercepts all thrown errors and returns a consistent JSON response.
- **Bubbling up** — When an error is not caught locally, it propagates up the call stack until it reaches the centralized error handler.

---

## Feature Details

### Error Classes

All custom error classes live in `src/errors/errors.ts` and extend `BaseError`. Use these classes for all thrown errors — do not throw plain `Error` objects.

Examples: `DatabaseError`, `ValidationError`.

**Default behavior:** errors should bubble up to `src/index.ts` and be handled centrally. Only catch errors locally if you have a specific reason to — if you do, add a comment explaining why.

---

### Error Options

Every custom error accepts an options object:

| Option | Type | Description |
|---|---|---|
| `message` | `string` | Internal log message. Never sent to the client. |
| `publicMessage` | `string` | Message sent to the client. Defaults to the error's built-in message if omitted. |
| `params` | `Record<string, unknown>` | Extra context for debugging or the client. |
| `cause` | `unknown` | The underlying error or cause. |

**Important:** `publicMessage` will never automatically use `message`. You must set it explicitly if you want the client to see a custom message. This prevents accidental leakage of sensitive information.

```ts
import { DatabaseError } from "./errors/errors";

throw new DatabaseError({
  message: "DATABASE_URL is not set in environment variables", // internal only
  publicMessage: "Server configuration error.",               // sent to client
  params: { env: "DATABASE_URL" },
});
```

If `publicMessage` is omitted, the client receives the error's default message (e.g. `"Database error"`).

---

### Centralized Error Handler

All errors are caught by Fastify's `setErrorHandler` in `src/errors/fastifyErrorHandler.ts`, which returns a consistent JSON response to the client.

```ts
fastify.setErrorHandler((error, request, reply) => {
  return reply.status(error.statusCode).send(error.toPublicError());
});
```

---

### Error Response Format

```json
{
  "success": false,
  "statusCode": 500,
  "code": "DATABASE_ERROR",
  "message": "Server configuration error.",
  "params": { "env": "DATABASE_URL" }
}
```

---

## FAQ

**Why shouldn't I use `message` as the client-facing message?**
`message` may contain sensitive internal details (environment variables, stack traces, etc.). Always use `publicMessage` for anything the client will see.

**When is it okay to catch errors locally?**
Only when you have a specific reason to handle or transform an error at that layer — for example, retrying a failed operation before giving up. Document the reason with a comment.

**What does the client see if I don't set `publicMessage`?**
The error class's built-in default message (e.g. `"Database error"` for `DatabaseError`).

---

## References

- `src/errors/errors.ts` — Available error classes and their defaults
- `src/errors/fastifyErrorHandler.ts` — Centralized Fastify error handler implementation