import type { FastifyRequest, FastifyReply } from "fastify";
import { AuthenticationError } from "../errors/errors";
import { normalizeAuth0Claims } from "../modules/users/auth0Claims";

export async function attachNormalizedClaims(
  request: FastifyRequest,
  _reply: FastifyReply,
): Promise<void> {
  if (!request.user) {
    throw new AuthenticationError({ message: "Unauthenticated request" });
  }

  request.authClaims = normalizeAuth0Claims(request.user);
}
