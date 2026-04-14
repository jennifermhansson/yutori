import type { FastifyRequest } from "fastify";
import { ForbiddenError } from "../errors/errors";
import * as usersService from "../modules/users/service";
import type { Role } from "./types";
import { getRoles } from "./helpers";

function isAdmin(request: FastifyRequest): boolean {
  return getRoles(request.user).includes("admin");
}

export function requireRole(role: Role) {
  return async (request: FastifyRequest): Promise<void> => {
    if (!getRoles(request.user).includes(role)) {
      throw new ForbiddenError({
        message: `Forbidden: ${role} access required`,
      });
    }
  };
}

export async function requireOwnAccount(
  request: FastifyRequest<{ Params: { id: number } }>,
): Promise<void> {
  if (!Number.isInteger(request.params.id) || request.params.id <= 0) {
    throw new ForbiddenError({
      message: "Forbidden: Invalid user id",
    });
  }

  const authenticatedUser = await usersService.getUserByAuth0Sub(
    request.user.sub,
  );

  if (authenticatedUser.id !== request.params.id) {
    throw new ForbiddenError({
      message: "Forbidden: Users can only access their own account",
    });
  }
}

export async function requireOwnAccountOrAdmin(
  request: FastifyRequest<{ Params: { id: number } }>,
): Promise<void> {
  if (isAdmin(request)) {
    return;
  }

  await requireOwnAccount(request);
}
