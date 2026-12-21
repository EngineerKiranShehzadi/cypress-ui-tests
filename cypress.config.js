const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://practicetestautomation.com',
  },
  viewportWidth: 1280,
  viewportHeight: 800,
})
