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
      script: "./index.js",
      cwd: "./services/auth",
      instances: 1,
    },
    {
      name: "chat",
      script: "./index.js",
      cwd: "./services/chat",
      instances: 1,
    },
    {
      name: "agent",
      script: "./index.js",
      cwd: "./services/agent",
      instances: 1,
    },
    {
      name: "billing",
      script: "./index.js",
      cwd: "./services/billing",
      instances: 1,
    },
  ],
};