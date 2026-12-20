import sequelize from "../config/db.js";

try {
  await sequelize.authenticate();
  await sequelize.query(`
    ALTER TABLE "public"."users"
    ADD COLUMN IF NOT EXISTS "is_active" BOOLEAN NOT NULL DEFAULT TRUE
  `);
  console.log("Users schema migration completed.");
} finally {
  await sequelize.close();
}
