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

const dateParamSchema = {
  type: "object",
  properties: {
    date: { type: "string", format: "date" },
  },
  required: ["date"],
  additionalProperties: false,
};

const dateSpanQuerySchema = {
  type: "object",
  properties: {
    from: { type: "string", format: "date" },
    to: { type: "string", format: "date" },
  },
  required: ["from", "to"],
  additionalProperties: false,
};

/**
|--------------------------------------------------
| Daily Check-Ins
|--------------------------------------------------
*/
export const createTodaysCheckInSchema: FastifySchema = {
  body: dailyCheckInBodySchema,
};

export const updateTodaysCheckInSchema: FastifySchema = {
  body: dailyCheckInBodySchema,
};

export const createCheckInByDateSchema: FastifySchema = {
  body: dailyCheckInBodySchema,
  params: dateParamSchema,
};

export const updateCheckInByDateSchema: FastifySchema = {
  body: dailyCheckInBodySchema,
  params: dateParamSchema,
};
export const deleteCheckInByDateSchema: FastifySchema = {
  params: dateParamSchema,
};

/**
|--------------------------------------------------
| Daily Reports
|--------------------------------------------------
*/
export const getReportByDateSchema: FastifySchema = {
  params: dateParamSchema,
};

export const getReportByDateSpanSchema: FastifySchema = {
  querystring: dateSpanQuerySchema,
};
