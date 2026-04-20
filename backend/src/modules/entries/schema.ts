import type { FastifySchema } from "fastify";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";

const booleanFieldProperties = Object.fromEntries(
  BOOLEAN_CHECK_IN_FIELDS.map((field) => [field.key, { type: "boolean" }]),
);

const dailyCheckInBodySchema = {
  type: "object",
  additionalProperties: false,
  required: ["sleepHours", "sleepRating"],
  properties: {
    checkInDate: { type: "string", format: "date" },
    sleepHours: { type: "integer", minimum: 1, maximum: 12 },
    sleepRating: { type: "integer", minimum: 1, maximum: 6 },
    ...booleanFieldProperties,
  },
};

export const createDailyCheckInSchema: FastifySchema = {
  body: dailyCheckInBodySchema,
};

export const updateTodayCheckInSchema: FastifySchema = {
  body: dailyCheckInBodySchema,
};
