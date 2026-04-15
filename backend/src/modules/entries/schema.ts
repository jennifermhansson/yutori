import type { FastifySchema } from "fastify";
import { BOOLEAN_CHECK_IN_FIELDS } from "../../utils/constants";

const booleanFieldProperties = Object.fromEntries(
  BOOLEAN_CHECK_IN_FIELDS.map((field) => [field, { type: "boolean" }]),
);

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
    required: ["sleepHours", "sleepRating"],
    properties: {
      checkInDate: { type: "string", format: "date" },

      sleepHours: { type: "integer", minimum: 1, maximum: 12 },
      sleepRating: { type: "integer", minimum: 1, maximum: 6 },

      ...booleanFieldProperties,
    },
  },
};

export const getDailyCheckInByDateSchema: FastifySchema = {
  params: {
    type: "object",
    required: ["userId", "date"],
    properties: {
      userId: { type: "integer" },
      date: { type: "string", format: "date" },
    },
  },
};

export const getTodayDailyCheckInSchema: FastifySchema = {
  params: {
    type: "object",
    required: ["userId"],
    properties: {
      userId: { type: "integer" },
    },
  },
};

export const listDailyCheckInsSchema: FastifySchema = {
  params: {
    type: "object",
    required: ["userId"],
    properties: {
      userId: { type: "integer" },
    },
  },
  querystring: {
    type: "object",
    additionalProperties: false,
    properties: {
      limit: { type: "integer", minimum: 1, maximum: 365 },
    },
  },
};
