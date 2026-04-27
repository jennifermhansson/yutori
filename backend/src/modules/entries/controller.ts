import type { FastifyReply, FastifyRequest } from "fastify";
import * as service from "./service";
import type { CheckInCreateRequest, CheckInUpdateRequest } from "./types";
import { requireAuthClaims } from "../../auth/attachNormalizedClaims";

export async function createDailyCheckIn(
  request: FastifyRequest<{ Body: CheckInCreateRequest }>,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const dailyCheckIn = await service.createDailyCheckIn(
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

export async function getAllReports(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const dailyReports = await service.getAllReports(claims.sub);

  return reply.status(200).send({
    success: true,
    data: dailyReports,
  });
}

export async function updateTodaysCheckIn(
  request: FastifyRequest<{ Body: CheckInUpdateRequest }>,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const dailyReport = await service.updateTodaysCheckIn(
    claims.sub,
    request.body,
  );

  return reply.status(200).send({
    success: true,
    data: dailyReport,
  });
}
