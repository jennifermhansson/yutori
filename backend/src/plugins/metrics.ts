import fp from "fastify-plugin";
import client from "prom-client";
import type { FastifyInstance } from "fastify";

client.collectDefaultMetrics();

async function metricsPlugin(app: FastifyInstance) {
  app.get("/metrics", async (_request, reply) => {
    reply.header("Content-Type", client.register.contentType);
    return client.register.metrics();
  });
}

export default fp(metricsPlugin);