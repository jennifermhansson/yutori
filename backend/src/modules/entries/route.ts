import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import { attachNormalizedClaims } from "../../auth/attachNormalizedClaims";
import { createDailyCheckInSchema } from "./schemas";
import * as controller from "../entries/controller";

export default async function entriesRoutes(
  fastifyServer: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastifyServer.route({
    method: "POST",
    url: "/users/:userId/daily-check-ins",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: createDailyCheckInSchema,
    handler: controller.createDailyCheckIn,
  });

}
