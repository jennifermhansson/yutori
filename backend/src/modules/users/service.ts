import { NotFoundError } from "../../errors/errors";
import type { User, UserCreateRequest, UserPayload, UserPublic } from "./types";
import * as repository from "./repository";
import UserMapper from "./mapper";

export async function createOrLoginUser(
  data: UserCreateRequest,
): Promise<{ user: User; isNew: boolean }> {
  const existingUser = await repository.getUserByAuth0Sub(data.auth0Sub);

  if (existingUser) {
    return { user: UserMapper.toDomain(existingUser), isNew: false };

    /* NOTE: In production, return only public data to client:
    return { user: UserMapper.toPublic(existingUser), isNew: false }; */
  }

  const payload: UserPayload = {
    id: crypto.randomUUID(),
    auth0Sub: data.auth0Sub,
    username: data.username,
    email: data.email,
  };

  const entityPayload = UserMapper.toEntityPayload(payload);

  const result = await repository.insertUser(entityPayload);

  return { user: UserMapper.toDomain(result), isNew: true };

  /* NOTE: In production, return only public data to client:
  return { user: UserMapper.toPublic(result), isNew: true }; */
}

export async function getUserById(id: string): Promise<User> {
  const result = await repository.getUserById(id);

  if (!result) {
    throw new NotFoundError({ message: "User not found" });
  }

  return UserMapper.toDomain(result);

  /* NOTE: In production, return only public data to client:
  return UserMapper.toPublic(result); */
}

export async function getUserByAuth0Sub(auth0Sub: string): Promise<User> {
  const result = await repository.getUserByAuth0Sub(auth0Sub);

  if (!result) {
    throw new NotFoundError({ message: "User not found" });
  }

  return UserMapper.toDomain(result);

  /* NOTE: In production, return only public data to client
  return UserMapper.toPublic(result); */
}

export async function getAllUsers(): Promise<User[]> {
  const results = await repository.getAllUsers();

  if (!results?.length) {
    throw new NotFoundError({ message: "No users found" });
  }

  return results.map((result): User => UserMapper.toDomain(result));

  /* NOTE: In production, return only public data to client:
  return results.map((result): UserPublic => UserMapper.toPublic(result)); */
}

export async function updateUser(
  id: string,
  updates: Partial<UserPayload>,
): Promise<User> {
  const updateFields = UserMapper.toPartialEntityPayload(updates);

  const result = await repository.updateUser(id, updateFields);

  if (!result) {
    throw new NotFoundError({ message: "User not found" });
  }

  return UserMapper.toDomain(result);

  /* NOTE: In production, return only public data to client:
  return UserMapper.toPublic(result); */
}

export async function deleteUser(id: string): Promise<boolean> {
  const deleted = await repository.deleteUser(id);

  if (!deleted) {
    throw new NotFoundError({ message: "User not found" });
  }

  return deleted;
}
