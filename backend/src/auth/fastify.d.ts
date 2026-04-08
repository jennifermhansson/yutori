import type { NormalizedAuth0Claims } from "../modules/users/auth0Claims";

declare module "fastify" {
  interface FastifyRequest {
    authClaims?: NormalizedAuth0Claims;
  }
}
