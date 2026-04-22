import type { FastifyInstance } from "fastify";
import fastifyPlugin from "fastify-plugin";

export default fastifyPlugin(async function (fastifyServer: FastifyInstance) {
  fastifyServer.decorateRequest("authClaims", undefined);
});
