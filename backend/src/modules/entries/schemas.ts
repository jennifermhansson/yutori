import type { FastifySchema } from "fastify";

export const createDailyCheckInSchema: FastifySchema = {
  params: {
    type: "object",
    required: ["userId"],
    properties: {
      userId: { type: "integer" },
    },
  },
  body: {
    type: "object",
    additionalProperties: false,
    required: ["isHealthy", "sleepQuality", "hasExercised", "moodLevel"],
    properties: {
      isHealthy: { type: "boolean" },
      sleepQuality: { type: "integer", minimum: 1, maximum: 5 },
      hasExercised: { type: "boolean" },
      moodLevel: { type: "integer", minimum: 1, maximum: 5 },
      checkInDate: { type: "string", format: "date" },
    },
  },
};
