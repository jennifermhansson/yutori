import { defineConfig } from "cypress";

export default defineConfig({
  projectId: 'xxi6q6',
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
