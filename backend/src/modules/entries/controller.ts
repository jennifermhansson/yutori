import type { FastifyReply, FastifyRequest } from "fastify";
import * as service from "./service";
import type { CheckInCreateRequest, CheckInUpdateRequest } from "./types";
import { requireAuthClaims } from "../../auth/attachNormalizedClaims";

/**
|--------------------------------------------------
| Daily Check-Ins
|--------------------------------------------------
*/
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

export async function updateTodaysCheckIn(
  request: FastifyRequest<{ Body: CheckInUpdateRequest }>,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const dailyReport = await service.updateCheckIn(claims.sub, request.body);

  return reply.status(200).send({
    success: true,
    data: dailyReport,
  });
}

export async function updateCheckInByDate(
  request: FastifyRequest<{
    Params: { date: string };
    Body: CheckInUpdateRequest;
  }>,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);

  const { date } = request.params;

  const dailyReport = await service.updateCheckIn(
    claims.sub,
    request.body,
    date,
  );

  return reply.status(200).send({
    success: true,
    data: dailyReport,
  });
}

/**
|--------------------------------------------------
| Daily Reports
|--------------------------------------------------
*/
export async function getTodaysReport(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const report = await service.getReport(claims.sub);

  return reply.status(200).send({
    success: true,
    data: report,
  });
}

export async function getReportByDate(
  request: FastifyRequest<{ Params: { date: string } }>,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);

  const { date } = request.params;

  const report = await service.getReport(claims.sub, date);

  return reply.status(200).send({ success: true, data: report });
}

export async function getReportsByDateSpan(
  request: FastifyRequest<{ Querystring: { from: string; to: string } }>,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);

  const { from, to } = request.query;

  const reports = await service.getReportsByDateSpan(claims.sub, from, to);

  return reply.status(200).send({
    success: true,
    data: reports,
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
