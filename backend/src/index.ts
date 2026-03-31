import { fastify, type FastifyInstance } from "fastify";
import fastifyCors from "@fastify/cors";
import fastifyHelmet from "@fastify/helmet";
import db from "./db";
import userRoutes from "./modules/users/route";
import { fastifyErrorHandler } from "./errors/fastifyErrorHandler";

const fastifyServer: FastifyInstance = fastify({ logger: true });

function validateConfig() {
  const clientOrigin = Bun.env.CLIENT_ORIGIN;

  if (!clientOrigin) {
    throw new Error("CLIENT_ORIGIN is not set in environment variables");
  }

  return clientOrigin;
}

// TODO: Review CORS and helmet settings for deployment compatibility.
async function registerPlugins(clientOrigin: string) {
  await fastifyServer.register(fastifyCors, {
    origin: clientOrigin,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  });

  await fastifyServer.register(fastifyHelmet);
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
  const clientOrigin = validateConfig();

  await checkDatabase();
  await registerPlugins(clientOrigin);
  await fastifyServer.register(userRoutes);

  try {
    const port = Number(Bun.env.PORT) || 3000;

    await fastifyServer.listen({
      // NOTE: For development only
      host: "0.0.0.0",
      port: port,
    });
  } catch (error) {
    fastifyServer.log.error(error);
    process.exit(1);
  }

  fastifyServer.log.info(`API server running at ${clientOrigin}`);
}

start();
