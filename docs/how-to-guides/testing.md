# Testing Guide

This document describes how to run and extend the automated tests for the frontend.

---

## Requirements

Before running any tests, make sure you have:

- Run `npm install` inside the `/frontend` folder
- Started the app with `docker compose up`
- Created a `cypress.env.json` file (see setup below)

---

## Setup — Cypress environment file

Cypress requires a local environment file with Auth0 credentials to run E2E tests.

1. Create a new file called `cypress.env.json` in /frontend root
2. Copy content from `cypress.example` to `cypress.env.json`
3. Fill in your credentials:

```json
{
  "auth0_domain": "your-domain.eu.auth0.com",
  "auth0_username": "your@email.com",
  "auth0_password": "yourpassword"
}
```

This file is listed in `.gitignore` and will never be committed to the repo.

---

## Running tests

Make sure that to start the app with `docker compose up`
From the `/frontend` folder:

| Command             | Description                           |
| ------------------- | ------------------------------------- |
| `npm run test:unit` | Runs unit tests with Vitest           |
| `npm run test:e2e`  | Runs E2E tests with Cypress           |
| `npm run test:all`  | Runs unit tests first, then E2E tests |

---

## Unit tests

Unit tests are written with **Vitest** and live next to the source files as `*.test.ts`.

### burnoutScore.test.ts

Tests the burnout score calculation logic in `burnoutScoreCalculator.ts`.

**limitScore** — verifies that the score is always clamped between 0 and 100:

- Returns 100 if value exceeds 100
- Returns 0 if value is negative
- Returns 0 if value is exactly 0
- Returns the same value if it is between 0 and 100
- Rounds decimals to whole numbers

**calculateBurnoutScore** — verifies the score mapping:

- Returns an empty array if input is null
- Returns the correct date and a numeric burnout score for a valid entry

### burnoutScore.nulls.test.ts

Covers `calculateBurnoutScore` behaviour when `sleepHours` and `sleepRating` are missing or null:

- Verifies the function accepts `sleepHours: null` and `sleepRating: null` without throwing.
- Asserts the expected numeric `burnoutScore` for the all-null case (e.g. `0` when no boolean fields contribute).

### buildRadarChartData.nulls.test.ts

Covers the radar-chart mapping for missing sleep values:

- Verifies that the `Sleep` metric is `0` when both `sleepHours` and `sleepRating` are `null`.

---

## E2E tests

E2E tests are written with **Cypress** and live in `cypress/e2e/`.

Elements are selected using `data-cy` attributes following the [Cypress best practices](https://docs.cypress.io/app/core-concepts/best-practices).

### home.cy.ts

Tests that the home page loads correctly and basic elements are visible:

- Yutori logo
- Dark mode toggle
- Start image
- Start heading
- Login button

Also tests that a user can log in via Auth0 and reach the dashboard.

### daily-check-in.cy.ts

Tests the full daily check-in flow for a user (only pass when the day has not been submitted yet):

- Login via Auth0
- Verifies navigation to `/dashboard`
- Clears localStorage and verifies the check-in prompt appears
- Tests wizard navigation (next, back, cancel, checks that advanced button does not exist)
- Restarts the wizard and fills in values:
  - Sleep hours slider (Mantainer adjusted pushes the arrow 8 times to the right so it gives the value of 8)
  - Sleep rating (Value of 3)
  - Symptoms switches (random)
  - Mood switches (random)
- Submits and verifies success message
- Logs out and verifies return to login page
