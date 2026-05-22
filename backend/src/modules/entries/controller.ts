import type { FastifyReply, FastifyRequest } from "fastify";
import * as service from "./service";
import type { CheckInCreateRequest, CheckInUpdateRequest } from "./types";

// --- Fastify Request Aliases ---
type CreateByDateFastifyRequest = FastifyRequest<{
  Params: { date: string };
  Body: CheckInCreateRequest;
}>;

type UpdateByDateFastifyRequest = FastifyRequest<{
  Params: { date: string };
  Body: CheckInUpdateRequest;
}>;

type DeleteByDateFastifyRequest = FastifyRequest<{
  Params: { date: string };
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

export async function createCheckInByDate(
  request: CreateByDateFastifyRequest,
  reply: FastifyReply,
) {
  const checkIn = await service.createCheckIn(
    request.authClaims.sub,
    request.body,
    request.params.date,
  );

  return reply.status(201).send({
    success: true,
    data: checkIn,
  });
}

export async function updateCheckInByDate(
  request: UpdateByDateFastifyRequest,
  reply: FastifyReply,
) {
  const dailyReport = await service.updateCheckIn(
    request.authClaims.sub,
    request.body,
    request.params.date,
  );

  return reply.status(200).send({
    success: true,
    data: dailyReport,
  });
}

export async function deleteCheckInByDate(
  request: DeleteByDateFastifyRequest,
  reply: FastifyReply,
) {
  await service.deleteCheckIn(
    request.authClaims.sub,
    request.params.date,
  );

  return reply.status(204).send();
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
  const report = await service.getReport(request.authClaims.sub);

  return reply.status(200).send({
    success: true,
    data: report,
  });
}

export async function getReportByDate(
  request: GetReportByDateFastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const report = await service.getReport(
    request.authClaims.sub,
    request.params.date,
  );

  return reply.status(200).send({ success: true, data: report });
}

export async function getReportsByDateSpan(
  request: GetReportsByDateSpanFastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const { from, to } = request.query;

  const reports = await service.getReportsByDateSpan(
    request.authClaims.sub,
    from,
    to,
  );

  return reply.status(200).send({
    success: true,
    data: reports,
  });
}

export async function getAllReports(
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> {
  const dailyReports = await service.getAllReports(request.authClaims.sub);

  return reply.status(200).send({
    success: true,
    data: dailyReports,
  });
}
