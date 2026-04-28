import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import {
  createCheckInByDateSchema,
  getReportByDateSchema,
  getReportByDateSpanSchema,
  updateCheckInByDateSchema,
} from "./schema";
import * as controller from "./controller";
import { requireAuth } from "../../auth/requireAuthWithClaims";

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
    url: "/me/daily-report/:date",
    preHandler: [requireAuth(fastifyServer)],
    schema: createCheckInByDateSchema,
    handler: controller.createCheckInByDate,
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

  fastifyServer.route({
    method: "PATCH",
    url: "/me/daily-report/:date",
    preHandler: [requireAuth(fastifyServer)],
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
    preHandler: [requireAuth(fastifyServer)],
    handler: controller.getTodaysReport,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report/:date",
    preHandler: [requireAuth(fastifyServer)],
    schema: getReportByDateSchema,
    handler: controller.getReportByDate,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report",
    preHandler: [requireAuth(fastifyServer)],
    schema: getReportByDateSpanSchema,
    handler: controller.getReportsByDateSpan,
  });

  fastifyServer.route({
    method: "GET",
    url: "/me/daily-report/all",
    preHandler: [requireAuth(fastifyServer)],
    handler: controller.getAllReports,
  });
}
