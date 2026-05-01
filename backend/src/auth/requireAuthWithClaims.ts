import type { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { attachNormalizedClaims } from "./attachNormalizedClaims";

export function requireAuth(fastifyInstance: FastifyInstance) {
  return async function (request: FastifyRequest, reply: FastifyReply) {
    await fastifyInstance.requireAuth()(request, reply);
    await attachNormalizedClaims(request, reply);
  };
}
