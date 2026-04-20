import type { FastifyReply, FastifyRequest } from "fastify";
import * as service from "./service";
import type {
  CreateDailyCheckInRequest,
  UpdateTodayDailyCheckInRequest,
} from "./types";
import { requireAuthClaims } from "../../auth/attachNormalizedClaims";

export async function createDailyReport(
  request: CreateDailyCheckInRequest,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const dailyCheckIn = await service.createDailyReport(
    claims.sub,
    request.body,
  );

  return reply.status(201).send({
    success: true,
    data: dailyCheckIn,
  });
}

export async function getTodaysReport(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const dailyReport = await service.getTodaysReport(claims.sub);

  return reply.status(200).send({
    success: true,
    data: dailyReport,
  });
}

export async function updateTodaysReport(
  request: UpdateTodayDailyCheckInRequest,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const dailyReport = await service.updateTodaysReport(
    claims.sub,
    request.body,
  );

  return reply.status(200).send({
    success: true,
    data: dailyReport,
  });
}
