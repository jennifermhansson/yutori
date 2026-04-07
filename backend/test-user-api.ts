import type { UserCreateRequest } from "./src/modules/users/types";

/**
|--------------------------------------------------
| ------ TEST USER API ------
| This script is intended for testing the user API endpoints of the backend service.
| It creates a new user and retrieves all users to verify that the API is working as expected.  
|
| ------ HOW TO RUN ------
| 1. Build and start the Docker container:
|   docker compose up --build -d
|
| 2. Start interactive shell in backend container:
|   docker compose exec backend sh
| 
| 3. Run this test script using Bun:
|   bun test-user-api.ts
|--------------------------------------------------
*/

function randomDigitString(length: number) {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");
}

const generateUserCreateRequest = (): UserCreateRequest => {
  const randomUsername = `user${randomDigitString(4)}`;
  const randomAuth0Sub = `auth0|${randomDigitString(16)}`;
  const randomEmail = `${randomUsername}@example.com`;

  return {
    username: randomUsername,
    auth0Sub: randomAuth0Sub,
    email: randomEmail,
  };
};

async function createTestUser() {
  const userData = generateUserCreateRequest();
  const response = await fetch("http://localhost:3000/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  console.log("New user:", data);
}

async function getAllUsers() {
  const response = await fetch("http://localhost:3000/users/");

  const data = await response.json();
  console.log("All users:", data);
}

async function main() {
  await createTestUser();
  await getAllUsers();
}

main();
