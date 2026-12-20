import { Sequelize } from "sequelize";
import { env } from "./env.js";

const isLocal = /localhost|127\.0\.0\.1/i.test(env.databaseUrl);

const sequelize = new Sequelize(env.databaseUrl, {
  dialect: "postgres",
  logging: false,
  dialectOptions: isLocal
    ? {}
    : {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      },
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
});

export default sequelize;
