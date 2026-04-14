import db from "../../db";
import { BaseError, DatabaseError } from "../../errors/errors";
import { mapPostgresError } from "../../errors/helpers";
import type { UserEntity, UserEntityPayload } from "./types";

export async function insertUser(user: UserEntityPayload): Promise<UserEntity> {
  try {
    const [result] = await db<UserEntity[]>`
    INSERT INTO users ${db(user)}
    RETURNING *
    `;

    if (!result) {
      throw new DatabaseError({ message: "No row returned" });
    }

    return result;
  } catch (error) {
    if (error instanceof BaseError) throw error;
    throw mapPostgresError(error);
  }
}

export async function getUserById(id: number): Promise<UserEntity | null> {
  try {
    const [result] = await db<UserEntity[]>`
    SELECT * FROM users
    WHERE id = ${id}
    `;

    return result ?? null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function getUserByAuth0Sub(
  auth0Sub: string,
): Promise<UserEntity | null> {
  try {
    const [result] = await db<UserEntity[]>`
    SELECT * FROM users
    WHERE auth0_sub = ${auth0Sub}
    `;

    return result ?? null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function getUserByEmail(
  email: string,
): Promise<UserEntity | null> {
  try {
    const [result] = await db<UserEntity[]>`
    SELECT * FROM users
    WHERE email = ${email}
    `;

    return result ?? null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function getAllUsers(): Promise<UserEntity[] | null> {
  try {
    const results = await db<UserEntity[]>`
    SELECT * from users
    `;

    return results.length ? results : null;
  } catch (error) {
    if (error instanceof BaseError) throw error;

    throw mapPostgresError(error);
  }
}

export async function updateUser(
  id: number,
  updates: Partial<UserEntityPayload>,
): Promise<UserEntity | null> {
  try {
    const [result] = await db<UserEntity[]>`
    UPDATE users
    SET ${db(updates)}
    WHERE id = ${id}
    RETURNING *
    `;

    return result ?? null;
  } catch (error) {
    throw mapPostgresError(error);
  }
}

export async function deleteUser(id: number): Promise<boolean> {
  try {
    const [result] = await db<{ id: number }[]>`
    DELETE FROM users 
    WHERE id = ${id}
    RETURNING id
    `;

    return !!result;
  } catch (error) {
    throw mapPostgresError(error);
  }
}
