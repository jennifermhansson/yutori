import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import * as controller from "./controller";
import * as schemas from "./schemas";
import { sanitizeUserRequest } from "./sanitizers";
import { requireOwnAccountOrAdmin, requireRole } from "../../auth/accessGuards";
import { requireAuth } from "../../auth/requireAuthWithClaims";

export default async function userRoutes(
  fastifyServer: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastifyServer.route({
    method: "POST",
    url: "/users",
    preHandler: [requireAuth(fastifyServer)],
    handler: controller.createOrLoginUser,
  });

  fastifyServer.route({
    method: "GET",
    url: "/users/:id",
    schema: schemas.getUserByIdSchema,
    preHandler: [requireAuth(fastifyServer), requireRole("admin")],
    handler: controller.getUserById,
  });

  fastifyServer.route({
    method: "GET",
    url: "/users/",
    preHandler: [requireAuth(fastifyServer), requireRole("admin")],
    handler: controller.getAllUsers,
  });

  fastifyServer.route({
    method: "PATCH",
    url: "/users/:id",
    schema: schemas.updateUserSchema,
    preValidation: sanitizeUserRequest,
    preHandler: [requireAuth(fastifyServer), requireOwnAccountOrAdmin],
    handler: controller.updateUser,
  });

  fastifyServer.route({
    method: "DELETE",
    url: "/users/:id",
    schema: schemas.deleteUserSchema,
    preHandler: [requireAuth(fastifyServer), requireOwnAccountOrAdmin],
    handler: controller.deleteUser,
  });
}
