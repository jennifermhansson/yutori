import type { FastifyReply, FastifyRequest } from "fastify";
import validator from "validator";
import { ValidationError } from "../../errors/errors";
import type { UserCreateRequest } from "./types";

function normalizeEmailOrThrow(email: string): string {
  const normalized = validator.normalizeEmail(email);
  if (!normalized) {
    throw new ValidationError({ message: "Email normalization failed" });
  }
  return normalized;
}

export async function sanitizeUserRequest(
  request: FastifyRequest<{ Body: Partial<UserCreateRequest> }>,
  _reply: FastifyReply,
) {
  if (!request.body) return;

  if (request.body.username !== undefined) {
    request.body.username = validator.escape(request.body.username.trim());
  }

  if (request.body.email !== undefined) {
    request.body.email = normalizeEmailOrThrow(request.body.email);
  }
}
