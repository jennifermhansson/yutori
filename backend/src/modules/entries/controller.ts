import type { FastifyReply } from "fastify";
import * as service from "./service";
import type { CreateDailyCheckInRequest } from "./types";
import { toCreateDailyCheckInInput } from "./mapper";

export async function createDailyCheckIn(
  request: CreateDailyCheckInRequest,
  reply: FastifyReply,
) {
  const input = toCreateDailyCheckInInput(request);
  const dailyCheckIn = await service.createDailyCheckIn(input);

  return reply.status(201).send({
    success: true,
    data: dailyCheckIn,
  });
}
