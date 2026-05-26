# API Reference

This document lists the available backend API endpoints and their usage.

## Overview

- Base path: `/api`
- Authentication: most endpoints require a valid Auth0 access token
- Response format: successful responses use `{ success: true, data: ... }`
- Error format: handled centrally and returned as a structured JSON error object

## Users

### POST `/api/users`

Creates the current authenticated user if they do not already exist, or returns the existing user.

- Auth: required
- Body: none
- Success responses:
  - `201 Created` when a new user is created
  - `200 OK` when the user already exists
- Response body:
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "username": "alice",
      "email": "alice@example.com"
    }
  }
  ```

###  GET `/api/users/:id`

Returns one user by database id.

- Auth: required
- Role: admin only
- Params:
  - `id` integer, minimum 1
- Success response:
  - `200 OK`
- Response body:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "username": "alice",
    "email": "alice@example.com"
  }
}
```

### GET `/api/users`

Returns all users.

- Auth: required
- Role: admin only
- Success response:
  - `200 OK`
- Response body:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "username": "alice",
      "email": "alice@example.com"
    }
  ]
}
```
### PATCH `/api/users/:id`

Updates the authenticated user's own account, or an admin account.

- Auth: required
- Access: own account or admin
- Params:
  - `id` integer, minimum 1
- Body:
  - `username` optional string, length 1 to 30
  - `email` optional string, valid email format
- Notes:
  - Incoming values are sanitized before validation completes
  - Username is trimmed and escaped
  - Email is normalized
- Success response:
  - `200 OK`

### DELETE `/api/users/:id`

Deletes a user.

- Auth: required
- Access: own account or admin
- Params:
  - `id` integer, minimum 1
- Success response:
  - `204 No Content`


## Daily reports and check-ins


### POST `/api/me/daily-report/:date `

Creates a daily check-in for a specific date.

- Auth: required
- Params:
  - `date` string in date format
- Body:
  - `checkInDate` optional string in date format
  - `sleepHours` optional integer or null, range 0 to 12
  - `sleepRating` optional integer or null, range 1 to 5
  - Boolean fields for activities, symptoms, and feelings
- Success response:
  - `201 Created`
- Response body:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "userId": 1,
    "sleepHours": 7,
    "sleepRating": 4,
    "checkInDate": "2026-05-26"
  }
}
```

### PATCH `/api/me/daily-report/:date`

Updates a daily check-in for a specific date.

- Auth: required
- Params:
  - `date` string in date format
- Body:
  - same shape as the create route
- Success response:
  - `200 OK`


### DELETE `/api/me/daily-report/:date`

Deletes a daily check-in for a specific date.

- Auth: required
- Params:
  - `date` string in date format
- Success response:
  - `204 No Content`



### GET `/api/me/daily-report/today`

Returns today's daily report for the authenticated user.

- Auth: required
- Success response:
- `200 OK`
- Response body:
- `data` contains the report object, or null if no report exists

### GET `/api/me/daily-report/:date`

Returns the daily report for a specific date.

- Auth: required
- Params:
  - `date` string in date format
- Success response:
  - `200 OK`
- Response body:
  - `data` contains the report object, or `null` if no report exists


### GET /api/me/daily-report

Returns reports within a date span.

- Auth: required
- Query parameters:
  - `from` string in date format
  - `to` string in date format
- Success response:
  - `200 OK`
- Response body:
```json
{
  "success": true,
  "data": []
}
```

### GET `/api/me/daily-report/all`

Returns all reports for the authenticated user.

- Auth: required
- Success response:
  - `200 OK`
  

## Error responses

The API uses the following error format:

```json
{
  "success": false,
  "statusCode": 404,
  "code": "NOT_FOUND",
  "message": "User not found",
  "params": {}
}
```

Common status codes:

- 400 bad request or validation failure
- 401 authentication failure
- 403 forbidden
- 404 resource not found
- 409 conflict
- 500 internal or database error
