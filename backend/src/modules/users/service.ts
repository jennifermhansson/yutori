import { NotFoundError } from "../../errors/errors";
import type { UserPayload, UserPublic } from "./types";
import * as repository from "./repository";
import UserMapper from "./mapper";
import type { NormalizedAuth0Claims } from "./auth0Claims";
import { assertNonEmptyString } from "../../utils/typeGuards";

export async function createOrLoginUser(
  claims: NormalizedAuth0Claims,
): Promise<{ user: UserPublic; isNew: boolean }> {
  const existingUser = await repository.getUserByAuth0Sub(claims.sub);

  if (existingUser) {
    return { user: UserMapper.toPublic(existingUser), isNew: false };
  }

  const emailPrefix = claims.email.split("@")[0];
  assertNonEmptyString(emailPrefix);

  const payload: UserPayload = {
    /*   id: crypto.randomUUID(), */
    auth0Sub: claims.sub,
    username: claims.nickname ?? emailPrefix,
    email: claims.email,
  };

  const entityPayload = UserMapper.toEntityPayload(payload);

  const result = await repository.insertUser(entityPayload);

  return { user: UserMapper.toPublic(result), isNew: true };
}

export async function getUserById(id: number): Promise<UserPublic> {
  const result = await repository.getUserById(id);

  if (!result) {
    throw new NotFoundError({ message: "User not found" });
  }

  return UserMapper.toPublic(result);
}

export async function getUserByAuth0Sub(auth0Sub: string): Promise<UserPublic> {
  const result = await repository.getUserByAuth0Sub(auth0Sub);

  if (!result) {
    throw new NotFoundError({ message: "User not found" });
  }

  return UserMapper.toPublic(result);
}

export async function getAllUsers(): Promise<UserPublic[]> {
  const results = await repository.getAllUsers();

  if (!results?.length) {
    throw new NotFoundError({ message: "No users found" });
  }

  return results.map((result): UserPublic => UserMapper.toPublic(result));
}

export async function updateUser(
  id: number,
  updates: Partial<UserPayload>,
): Promise<UserPublic> {
  const updateFields = UserMapper.toPartialEntityPayload(updates);

  const result = await repository.updateUser(id, updateFields);

  if (!result) {
    throw new NotFoundError({ message: "User not found" });
  }

  return UserMapper.toPublic(result);
}

export async function deleteUser(id: number): Promise<boolean> {
  const deleted = await repository.deleteUser(id);

  if (!deleted) {
    throw new NotFoundError({ message: "User not found" });
  }

  return deleted;
}
