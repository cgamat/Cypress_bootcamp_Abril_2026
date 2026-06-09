const { defineConfig } = require('cypress');
module.exports = defineConfig({
  e2e: {
    supportFile: false,
    specPattern: "cypress/e2e/**/*.feature",
    async setupNodeEvents(on, config) {
      // ...
    },
  },
});
