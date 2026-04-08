import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import * as controller from "./controller";
import * as schemas from "./schemas";
import { sanitizeUserRequest } from "./sanitizers";
import { requireOwnAccountOrAdmin, requireRole } from "../../auth/accessGuards";
import { attachNormalizedClaims } from "../../auth/attachNormalizedClaims";

export default async function userRoutes(
  fastifyServer: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastifyServer.route({
    method: "POST",
    url: "/users",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: schemas.createUserSchema,
    handler: controller.createOrLoginUser,
  });

  fastifyServer.route({
    method: "GET",
    url: "/users/:id",
    schema: schemas.getUserByIdSchema,
    preHandler: [
      fastifyServer.requireAuth(),
      attachNormalizedClaims,
      requireRole("admin"),
    ],
    handler: controller.getUserById,
  });

  fastifyServer.route({
    method: "GET",
    url: "/users/",
    preHandler: [
      fastifyServer.requireAuth(),
      attachNormalizedClaims,
      requireRole("admin"),
    ],
    handler: controller.getAllUsers,
  });

  fastifyServer.route({
    method: "PATCH",
    url: "/users/:id",
    schema: schemas.updateUserSchema,
    preValidation: sanitizeUserRequest,
    preHandler: [
      fastifyServer.requireAuth(),
      attachNormalizedClaims,
      requireOwnAccountOrAdmin,
    ],
    handler: controller.updateUser,
  });

  fastifyServer.route({
    method: "DELETE",
    url: "/users/:id",
    schema: schemas.deleteUserSchema,
    preHandler: [
      fastifyServer.requireAuth(),
      attachNormalizedClaims,
      requireOwnAccountOrAdmin,
    ],
    handler: controller.deleteUser,
  });
}
