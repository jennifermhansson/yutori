import { fastify, type FastifyInstance } from "fastify";
import fastifyCors from "@fastify/cors";
import fastifyHelmet from "@fastify/helmet";
import db from "./src/db";
import userRoutes from "./src/modules/users/route";

const fastifyServer: FastifyInstance = fastify({ logger: true });

function validateConfig() {
  const clientOrigin = Bun.env.CLIENT_ORIGIN;

  if (!clientOrigin) {
    throw new Error("CLIENT_ORIGIN is not set in environment variables");
  }

  return clientOrigin;
}

async function registerPlugins(clientOrigin: string) {
  // TODO: Review CORS and helmet settings for deployment compatibility.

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

fastifyServer.setErrorHandler((error: unknown, request, reply): void => {
  // TODO: set up error handler
});

async function start(): Promise<void> {
  const clientOrigin = validateConfig();

  await checkDatabase();
  await registerPlugins(clientOrigin);
  await fastifyServer.register(userRoutes);

  try {
    await fastifyServer.listen({
      // NOTE: For development only
      host: "0.0.0.0",
      port: 3000,
    });
  } catch (error) {
    fastifyServer.log.error(error);
    process.exit(1);
  }

  fastifyServer.log.info(`API server running at ${clientOrigin}`);
}

start();
