const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    projectID: "sm8a1c",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
