import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import { attachNormalizedClaims } from "../../auth/attachNormalizedClaims";
import { createDailyCheckInSchema } from "./schema";
import * as controller from "./controller";

export default async function dailyCheckInRoutes(
  fastifyServer: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastifyServer.route({
    method: "POST",
    url: "/me/daily-check-ins",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: createDailyCheckInSchema,
    handler: controller.createDailyCheckIn,
  });
}
