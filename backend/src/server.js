import { createApp } from "./app.js";
import { env } from "./config/env.js";
import sequelize from "./config/db.js";
import "./models/index.js";

const app = createApp();

async function start() {
  await sequelize.authenticate();
  if (env.syncDatabase) {
    await sequelize.sync();
  }
  const server = app.listen(env.port, () => {
    console.log(`MAU Clinic API listening on port ${env.port}`);
  });

  const shutdown = (signal) => {
    console.log(`${signal} received; closing API server.`);
    server.close(async (error) => {
      if (error) {
        console.error(error);
        process.exitCode = 1;
      }
      await sequelize.close();
    });
  };
  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

start().catch((error) => {
  console.error("Unable to start MAU Clinic API.", error);
  process.exitCode = 1;
});
