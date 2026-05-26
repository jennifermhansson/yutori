# Schemas

This page summarizes the main database tables and API shapes. For exact validation rules, see `backend/src/modules/entries/schema.ts`.

## Database (tables)

- **users**
  - Purpose: authenticated user profile data.
  - Key fields: `id`, `auth0_sub`, `username`, `email`, `created_at`, `updated_at`.
  - Constraints: `auth0_sub`, `username`, and `email` are unique and required.
  - Notes: `updated_at` is maintained by a database trigger.

- **daily_check_ins**
  - Purpose: one daily check-in record per user.
  - Key fields: `id`, `user_id`, `sleep_hours`, `sleep_rating`, boolean check fields, `check_in_date`, `created_at`, `updated_at`.
  - Constraints: `user_id` references `users.id`; `sleep_hours` is `0–12`; `sleep_rating` is `1–5`; one record per user per day.
  - Notes: `updated_at` is maintained by a database trigger.

## Relationship

```mermaid
erDiagram
  USERS ||--o{ DAILY_CHECK_INS : has
  USERS {
    int id PK
    string auth0_sub UK
    string username UK
    string email UK
  }
  DAILY_CHECK_INS {
    int id PK
    int user_id FK
    date check_in_date
  }
```

## API request/response schemas

- Response envelope:
  - Success: `{ "success": true, "data": ... }`
  - Error: see [Error Response Format](../how-to-guides/error-handling.md#error-response-format)

- `User` response
  - Fields: `id`, `username`, `email`.

- Create / update user request
  - Body: `username` (1–30 chars), `email` (valid email).
  - `PATCH` accepts partial updates.

- Daily check-in create / update
  - Body:
    - `checkInDate` (optional date string; the route date is the source of truth when present).
    - `sleepHours` (`integer|null`, `0–12`).
    - `sleepRating` (`integer|null`, `1–5`).
    - Boolean check fields, each optional and strictly boolean.
  - Validation: additional properties are rejected.

## Constraints & behavior

- One check-in per user per day is enforced by the database.
