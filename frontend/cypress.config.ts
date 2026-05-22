import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "xxi6q6",
  allowCypressEnv: false,
  e2e: {
    specPattern: [
      "cypress/e2e/home.cy.ts",
      "cypress/e2e/daily-check-in.cy.ts",
    ],
  },
});