const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30000,
  retries: 0,
  workers: 1,
  reporter: [["list"], ["html", { outputFolder: "results/html", open: "never" }]],
  use: {
    baseURL: process.env.CAMPUSPE_BASE_URL || "https://preprod-5927.campuspe.com/",
    headless: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure"
  },
  projects: [
    { name: "chrome", use: { channel: "chrome" } },
    { name: "edge", use: { channel: "msedge" } }
  ]
});
