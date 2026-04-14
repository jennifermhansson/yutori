import type {
  User,
  UserPayload,
  UserEntity,
  UserEntityPayload,
  UserPublic,
} from "./types";

export const UserMapper = {
  toDomain(entity: UserEntity): User {
    return {
      id: entity.id,
      auth0Sub: entity.auth0_sub,
      username: entity.username,
      email: entity.email,
      createdAt: entity.created_at,
      updatedAt: entity.updated_at,
    };
  },

  toEntityPayload(user: UserPayload): UserEntityPayload {
    return {
      auth0_sub: user.auth0Sub,
      username: user.username,
      email: user.email,
    };
  },

  toPartialEntityPayload(
    updates: Partial<UserPayload>,
  ): Partial<UserEntityPayload> {
    const payload: Partial<UserEntityPayload> = {};

    if (updates.username !== undefined) payload.username = updates.username;
    if (updates.email !== undefined) payload.email = updates.email;

    return payload;
  },

  toPublic(input: User | UserEntity): UserPublic {
    return {
      id: input.id,
      email: input.email,
      username: input.username,
    };
  },
};

export default UserMapper;
