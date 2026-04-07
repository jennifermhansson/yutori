import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import * as controller from "./controller";
import * as schemas from "./schemas";
import { sanitizeUserRequest } from "./sanitizers";

export default async function userRoutes(
  fastifyServer: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastifyServer.route({
    method: "POST",
    url: "/users",
    // TODO: add auth preHandler when implemented
    schema: schemas.createUserSchema,
    preValidation: sanitizeUserRequest,
    handler: controller.createOrLoginUser,
  });

  fastifyServer.route({
    method: "GET",
    url: "/users/:id",
    // TODO: add auth preHandler when implemented
    schema: schemas.getUserByIdSchema,
    handler: controller.getUserById,
  });

  fastifyServer.route({
    method: "GET",
    url: "/users/",
    // TODO: add auth preHandler when implemented
    handler: controller.getAllUsers,
  });

  fastifyServer.route({
    method: "PATCH",
    url: "/users/:id",
    schema: schemas.updateUserSchema,
    preValidation: sanitizeUserRequest,
    // TODO: add auth preHandler when implemented
    handler: controller.updateUser,
  });

  fastifyServer.route({
    method: "DELETE",
    url: "/users/:id",
    // TODO: add auth preHandler when implemented
    schema: schemas.deleteUserSchema,
    handler: controller.deleteUser,
  });
}
