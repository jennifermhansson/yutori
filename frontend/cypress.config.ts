import { defineConfig } from "cypress";
import { loadEnv } from "vite";

const env = loadEnv("", process.cwd(), "");


export default defineConfig({
  projectId: "xxi6q6",
  allowCypressEnv: false,
  e2e: {
    baseUrl: env.VITE_BASE_URL ?? "http://localhost:5173",
    specPattern: [
      "cypress/e2e/home.cy.ts",
      "cypress/e2e/daily-check-in.cy.ts",
    ],
  },
});