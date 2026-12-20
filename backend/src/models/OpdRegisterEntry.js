import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class OpdRegisterEntry extends Model {}

OpdRegisterEntry.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    opdNumber: { type: DataTypes.STRING(30), allowNull: false, unique: true, field: "opd_number" },
    diagnosis: { type: DataTypes.TEXT, allowNull: true },
    treatment: { type: DataTypes.TEXT, allowNull: true },
    registeredAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW, field: "registered_at" },
  },
  { sequelize, modelName: "OpdRegisterEntry", tableName: "opd_register_entries", underscored: true },
);

export default OpdRegisterEntry;
