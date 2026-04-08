/**
|--------------------------------------------------
| 1. API: Incoming data (UserCreateRequest)
| 2. Internal: Payload with id (UserPayload)
| 3. Database: Entity and payload (UserEntity, UserEntityPayload)
| 4. Domain: Business logic model (User)
| 5. API: Public user data (UserPublic)
|--------------------------------------------------
*/

/**
|--------------------------------------------------
| API: Incoming data from frontend (no id)
|--------------------------------------------------
*/
export type UserCreateRequest = {
  username: string;
  email: string;
};

/**
|--------------------------------------------------
| Internal: Payload with id and auth0Sub (for domain logic, before DB mapping)
|--------------------------------------------------
*/
export type UserPayload = UserCreateRequest & {
  id: string;
  auth0Sub: string;
};

/**
|--------------------------------------------------
| Database: DB row (snake_case, with timestamps)
|--------------------------------------------------
*/
export type UserEntity = {
  id: string;
  auth0_sub: string;
  email: string;
  username: string;
  created_at: string;
  updated_at: string;
};

/**
|--------------------------------------------------
| Database: Insert/update payload (no timestamps)
|--------------------------------------------------
*/
export type UserEntityPayload = Pick<
  UserEntity,
  "id" | "auth0_sub" | "email" | "username"
>;

/**
 |--------------------------------------------------
 | Domain: Business logic model (camelCase, with timestamps)
 |--------------------------------------------------
 */
export type User = {
  id: string;
  auth0Sub: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

/**
 |--------------------------------------------------
 | API: Public user data (exposed to frontend)
 |--------------------------------------------------
 */
export type UserPublic = Pick<User, "id" | "username">;