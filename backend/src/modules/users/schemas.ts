import type { FastifySchema } from "fastify";

export const createUserSchema: FastifySchema = {
  // Request body is intentionally unused for login; Auth0 token claims are source of truth.
};

export const getUserByIdSchema: FastifySchema = {
  params: {
    type: "object",
    required: ["id"],
    properties: {
      id: { type: "string", format: "uuid" },
    },
    additionalProperties: false,
  },
};

export const updateUserSchema: FastifySchema = {
  params: {
    type: "object",
    required: ["id"],
    properties: {
      id: { type: "string", format: "uuid" },
    },
    additionalProperties: false,
  },
  body: {
    type: "object",
    properties: {
      username: { type: "string", minLength: 1, maxLength: 30 },
      email: { type: "string", format: "email" },
    },
    additionalProperties: false,
  },
};

export const deleteUserSchema: FastifySchema = {
  params: {
    type: "object",
    required: ["id"],
    properties: {
      id: { type: "string", format: "uuid" },
    },
    additionalProperties: false,
  },
};
