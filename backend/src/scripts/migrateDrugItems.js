import sequelize from "../config/db.js";

try {
  await sequelize.authenticate();
  await sequelize.query(`
    CREATE TABLE IF NOT EXISTS public.drug_items (
      id UUID PRIMARY KEY,
      name VARCHAR(160) NOT NULL,
      batch_number VARCHAR(80) NOT NULL UNIQUE,
      quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
      reorder_level INTEGER NOT NULL DEFAULT 0 CHECK (reorder_level >= 0),
      expiry_date DATE,
      unit VARCHAR(40),
      created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log("Drug store stock table is ready.");
} finally {
  await sequelize.close();
}
