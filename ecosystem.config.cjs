const fs = require("fs");
const path = require("path");

function loadEnvFile(envPath) {
  const vars = {};
  if (!fs.existsSync(envPath)) return vars;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim();
    vars[key] = val;
  }
  return vars;
}

const baseEnv = loadEnvFile(path.join(__dirname, ".env"));

module.exports = {
  apps: [
    {
      name: "pr-tracker-mongodb",
      cwd: path.join(__dirname, "pr-tracker-mongodb"),
      script: "src/index.js",
      env: { ...baseEnv, NODE_ENV: "production", PORT: 5004 },
    },
    {
      name: "pr-tracker-backend",
      cwd: path.join(__dirname, "pr-tracker-backend"),
      script: "server.js",
      env: { ...baseEnv, NODE_ENV: "production", PORT: 5005 },
    },
    {
      name: "pr-tracker-ai-agent",
      cwd: path.join(__dirname, "pr-tracker-ai-agent"),
      script: "index.js",
      env: { ...baseEnv, NODE_ENV: "production", PORT: 5003 },
    },
    {
      name: "pr-tracker-main-backend",
      cwd: path.join(__dirname, "pr-tracker-main-backend"),
      script: "src/index.js",
      env: { ...baseEnv, NODE_ENV: "production", PORT: 5002 },
    },
    {
      name: "pr-tracker-service-router",
      cwd: path.join(__dirname, "pr-tracker-service-router"),
      script: "src/index.js",
      env: { ...baseEnv, NODE_ENV: "production", PORT: 5000 },
    },
  ],
};
