import type { FastifyReply } from "fastify";
import type { CreateDailyCheckInRequest } from "./types";
import * as service from "./service";

export async function createDailyCheckIn(
  request: CreateDailyCheckInRequest,
  reply: FastifyReply,
) {
  const userId = Number(request.params.userId);

  const dailyCheckIn = await service.createDailyCheckIn({
    userId,
    isHealthy: request.body.isHealthy,
    sleepQuality: request.body.sleepQuality,
    hasExercised: request.body.hasExercised,
    moodLevel: request.body.moodLevel,
    checkInDate: request.body.checkInDate,
  });

  return reply.status(201).send({
    success: true,
    data: dailyCheckIn,
  });
}
