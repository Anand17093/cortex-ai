module.exports = {
  apps: [
    {
      name: "gateway",
      cwd: "./gateway",
      script: "index.js",
      instances: 1,
    },
    {
      name: "auth",
      cwd: "./services/auth",
      script: "index.js",
      instances: 1,
    },
    {
      name: "chat",
      cwd: "./services/chat",
      script: "index.js",
      instances: 1,
    },
    {
      name: "agent",
      cwd: "./services/agent",
      script: "index.js",
      instances: 1,
    },
    {
      name: "billing",
      cwd: "./services/billing",
      script: "index.js",
      instances: 1,
    },
  ],
};