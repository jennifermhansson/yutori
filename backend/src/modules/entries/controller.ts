import type { FastifyReply, FastifyRequest } from "fastify";
import * as service from "./service";
import type { CheckInCreateRequest, CheckInUpdateRequest } from "./types";
import { requireAuthClaims } from "../../auth/attachNormalizedClaims";

// --- Fastify Request Aliases ---
type CreateTodayFastifyRequest = FastifyRequest<{
  Body: CheckInCreateRequest;
}>;

type CreateByDateFastifyRequest = FastifyRequest<{
  Params: { date: string };
  Body: CheckInCreateRequest;
}>;

type UpdateTodayFastifyRequest = FastifyRequest<{
  Body: CheckInUpdateRequest;
}>;

type UpdateByDateFastifyRequest = FastifyRequest<{
  Params: { date: string };
  Body: CheckInUpdateRequest;
}>;

type GetReportByDateFastifyRequest = FastifyRequest<{
  Params: { date: string };
}>;

type GetReportsByDateSpanFastifyRequest = FastifyRequest<{
  Querystring: { from: string; to: string };
}>;

/**
|--------------------------------------------------
| Daily Check-Ins
|--------------------------------------------------
*/
export async function createTodaysCheckIn(
  request: CreateTodayFastifyRequest,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);
  const checkIn = await service.createCheckIn(claims.sub, request.body);

  return reply.status(201).send({
    success: true,
    data: checkIn,
  });
}

export async function createCheckInByDate(
  request: CreateByDateFastifyRequest,
  reply: FastifyReply,
) {
  const claims = requireAuthClaims(request);

  const checkIn = await service.createCheckIn(
    claims.sub,
    request.body,
    request.params.date,
  );

  return reply.status(201).send({
    success: true,
    data: checkIn,
  });
}

export async function updateTodaysCheckIn(
  request: UpdateTodayFastifyRequest,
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
  request: UpdateByDateFastifyRequest,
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
): Promise<void> {
  const claims = requireAuthClaims(request);
  const report = await service.getReport(claims.sub);

  return reply.status(200).send({
    success: true,
    data: report,
  });
}

export async function getReportByDate(
  request: GetReportByDateFastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const claims = requireAuthClaims(request);

  const { date } = request.params;

  const report = await service.getReport(claims.sub, date);

  return reply.status(200).send({ success: true, data: report });
}

export async function getReportsByDateSpan(
  request: GetReportsByDateSpanFastifyRequest,
  reply: FastifyReply,
): Promise<void> {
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
): Promise<void> {
  const claims = requireAuthClaims(request);
  const dailyReports = await service.getAllReports(claims.sub);

  return reply.status(200).send({
    success: true,
    data: dailyReports,
  });
}
