import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import { attachNormalizedClaims } from "../../auth/attachNormalizedClaims";
import {
  createCheckInByDateSchema,
  createTodaysCheckInSchema,
  getReportByDateSchema,
  getReportByDateSpanSchema,
  updateCheckInByDateSchema,
  updateTodaysCheckInSchema,
} from "./schema";
import * as controller from "./controller";

// TODO[epic=auth]: add preHandler `requireOwnAccount`
export default async function dailyCheckInRoutes(
  fastifyServer: FastifyInstance,
  _options: FastifyPluginOptions,
) {
  /**
  |--------------------------------------------------
  | Daily Check-Ins
  |--------------------------------------------------
  */
  fastifyServer.route({
    method: "POST",
    url: "/me/daily-report/today",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: createTodaysCheckInSchema,
    handler: controller.createTodaysCheckIn,
  });

  fastifyServer.route({
    method: "PATCH",
    url: "/me/daily-report/today",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: updateTodaysCheckInSchema,
    handler: controller.updateTodaysCheckIn,
  });

  fastifyServer.route({
    method: "POST",
    url: "/me/daily-report/:date",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: createCheckInByDateSchema,
    handler: controller.createCheckInByDate,
  });

  fastifyServer.route({
    method: "PATCH",
    url: "/me/daily-report/:date",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: updateCheckInByDateSchema,
    handler: controller.updateCheckInByDate,
  });

  /**
  |--------------------------------------------------
  | Daily Reports
  |--------------------------------------------------
  */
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
    schema: getReportByDateSchema,
    handler: controller.getReportByDate,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    schema: getReportByDateSpanSchema,
    handler: controller.getReportsByDateSpan,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report/all",
    preHandler: [fastifyServer.requireAuth(), attachNormalizedClaims],
    handler: controller.getAllReports,
  });
}
