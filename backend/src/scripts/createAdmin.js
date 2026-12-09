import "../models/index.js";
import { env } from "../config/env.js";
import sequelize from "../config/db.js";
import { User } from "../models/index.js";

const name = process.env.ADMIN_NAME;
const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!name || !email || !password || password.length < 12) {
  throw new Error("Set ADMIN_NAME, ADMIN_EMAIL, and an ADMIN_PASSWORD of at least 12 characters in backend/.env.");
}

try {
  await sequelize.authenticate();
  if (env.syncDatabase) await sequelize.sync();
  const existing = await User.findOne({ where: { email } });
  if (existing) {
    throw new Error("An account already exists for ADMIN_EMAIL; no changes were made.");
  }
  const admin = await User.create({
    name,
    email,
    passwordHash: password,
    role: "Admin",
  });
  console.log(`Created initial Admin account for ${admin.email}.`);
} finally {
  await sequelize.close();
}
