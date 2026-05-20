import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import {
  createCheckInByDateSchema,
  deleteCheckInByDateSchema,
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
  fastifyServer.route({
    method: "POST",
    url: "/me/daily-report/:date",
    preHandler: [requireAuth(fastifyServer)],
    schema: createCheckInByDateSchema,
    handler: controller.createCheckInByDate,
  });

  fastifyServer.route({
    method: "PATCH",
    url: "/me/daily-report/:date",
    preHandler: [requireAuth(fastifyServer)],
    schema: updateCheckInByDateSchema,
    handler: controller.updateCheckInByDate,
  });

  fastifyServer.route({
    method: "DELETE",
    url: "/me/daily-report/:date",
    preHandler: [requireAuth(fastifyServer)],
    schema: deleteCheckInByDateSchema,
    handler: controller.deleteCheckInByDate,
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
