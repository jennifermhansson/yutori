import { fastify, type FastifyInstance } from "fastify";
import fastifyCors from "@fastify/cors";
import fastifyHelmet from "@fastify/helmet";
import fastifyAuth0Api from "@auth0/auth0-fastify-api";
import db from "./db";
import userRoutes from "./modules/users/route";
import entriesRoutes from "./modules/entries/route";
import { fastifyErrorHandler } from "./errors/fastifyErrorHandler";
import { InternalError } from "./errors/errors";
import { assertNonEmptyString } from "./utils/typeGuards";
import authDecorators from "./auth/authDecorators";
import fastifyRateLimit from "@fastify/rate-limit";
import metricsPlugin from "./plugins/metrics";

const fastifyServer: FastifyInstance = fastify({ logger: true });

await fastifyServer.register(authDecorators);

function requireEnv(name: string, value: string | undefined): string {
  try {
    assertNonEmptyString(value);
  } catch {
    throw new InternalError({
      message: `Missing environment variable: ${name}`,
    });
  }

  return value;
}

function getServerConfig() {
  const clientOrigin = requireEnv("CLIENT_ORIGIN", Bun.env.CLIENT_ORIGIN);
  const port = Number(Bun.env.PORT) || 3000;

  return {
    clientOrigin,
    port,
  };
}

function getAuth0Config() {
  return {
    domain: requireEnv("AUTH0_DOMAIN", Bun.env.AUTH0_DOMAIN),
    audience: requireEnv("AUTH0_AUDIENCE", Bun.env.AUTH0_AUDIENCE),
  };
}

const { domain, audience } = getAuth0Config();
const { clientOrigin, port } = getServerConfig();

await fastifyServer.register(fastifyAuth0Api, { domain, audience });

// TODO: Review CORS and helmet settings for deployment compatibility.
async function registerPlugins(clientOrigin: string) {
  await fastifyServer.register(fastifyCors, {
    origin: clientOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
  });

  await fastifyServer.register(metricsPlugin);
  await fastifyServer.register(fastifyHelmet);

  await fastifyServer.register(userRoutes, { prefix: "/api" });
  await fastifyServer.register(entriesRoutes, { prefix: "/api" });

  await fastifyServer.register(fastifyRateLimit, {
    max: 100,
    timeWindow: "1 minute",
  });
}

async function checkDatabase() {
  try {
    await db`SELECT 1`;
    fastifyServer.log.info("Database connected successfully");
  } catch (error) {
    fastifyServer.log.error("Failed to connect to database");
    fastifyServer.log.error(error);

    process.exit(1);
  }
}

fastifyServer.setErrorHandler(fastifyErrorHandler);

async function start(): Promise<void> {
  await checkDatabase();
  await registerPlugins(clientOrigin);
  await fastifyServer.register(userRoutes);
  await fastifyServer.register(entriesRoutes);

  try {
    await fastifyServer.listen({
      host: "0.0.0.0", // NOTE: For development only
      port,
    });
  } catch (error) {
    fastifyServer.log.error(error);
    process.exit(1);
  }

  fastifyServer.log.info(`API server running at http://localhost:${port}`);
}

start();
