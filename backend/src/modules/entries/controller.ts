import type { FastifyReply } from "fastify";
import * as service from "./service";
import type { CreateDailyCheckInRequest } from "./types";
import { requireAuthClaims } from "../../auth/attachNormalizedClaims";

export async function createDailyCheckIn(
  request: CreateDailyCheckInRequest,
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
