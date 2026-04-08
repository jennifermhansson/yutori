/**
|--------------------------------------------------
| ------ TEST USER API ------
| This script is intended for testing the user API endpoints of the backend service.
| It logs in/syncs a user via Auth0 token and retrieves all users.
|
| ------ HOW TO RUN ------
| 1. Build and start the Docker container:
|   docker compose up --build -d
|
| 2. Start interactive shell in backend container:
|   docker compose exec backend sh
| 
| 3. Run this test script using Bun:
|   AUTH0_TEST_TOKEN="<paste-jwt>" bun test-user-api.ts
|--------------------------------------------------
*/

const BASE_URL = Bun.env.API_BASE_URL ?? "http://localhost:3000";
const AUTH0_TEST_TOKEN = Bun.env.AUTH0_TEST_TOKEN;

type ApiResult = {
  status: number;
  body: unknown;
};

async function callApi(path: string, init?: RequestInit): Promise<ApiResult> {
  const response = await fetch(`${BASE_URL}${path}`, init);
  const text = await response.text();

  let parsed: unknown = text;

  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      // Keep plain text when response is not JSON.
    }
  }

  return {
    status: response.status,
    body: parsed,
  };
}

async function loginOrSyncUser() {
  if (!AUTH0_TEST_TOKEN) {
    throw new Error("Missing AUTH0_TEST_TOKEN environment variable");
  }

  const result = await callApi("/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${AUTH0_TEST_TOKEN}`,
    },
    body: JSON.stringify({}),
  });

  console.log("POST /users status:", result.status);
  console.log("POST /users body:", result.body);
}

async function getAllUsers() {
  const result = await callApi("/users/");

  console.log("GET /users/ status:", result.status);
  console.log("GET /users/ body:", result.body);
}

async function main() {
  await loginOrSyncUser();
  await getAllUsers();
}

main();
