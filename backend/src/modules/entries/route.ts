import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import { attachNormalizedClaims } from "../../auth/attachNormalizedClaims";
import { createDailyCheckInSchema, updateTodayCheckInSchema } from "./schema";
import * as controller from "./controller";

// TODO[epic=auth]: add preHandler `requireOwnAccount`
export default async function dailyCheckInRoutes(
  fastifyServer: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  fastifyServer.route({
    method: "POST",
    url: "/me/daily-report/today",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: createDailyCheckInSchema,
    handler: controller.createDailyCheckIn,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report/today",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    handler: controller.getTodaysReport,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report/:date",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    handler: controller.getReportByDate,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    handler: controller.getReportsByDateSpan,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report/all",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    handler: controller.getAllReports,
  });

  fastifyServer.route({
    method: "PATCH",
    url: "/me/daily-report/today",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: updateTodayCheckInSchema,
    handler: controller.updateTodaysCheckIn,
  });
}
