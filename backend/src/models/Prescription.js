import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class Prescription extends Model {}

Prescription.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    medication: { type: DataTypes.STRING(160), allowNull: false },
    dosage: { type: DataTypes.STRING(100), allowNull: true },
    quantity: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
    instructions: { type: DataTypes.TEXT, allowNull: true },
    status: { type: DataTypes.ENUM("Pending", "Dispensed", "Cancelled"), allowNull: false, defaultValue: "Pending" },
    dispensedAt: { type: DataTypes.DATE, allowNull: true, field: "dispensed_at" },
  },
  { sequelize, modelName: "Prescription", tableName: "prescriptions", underscored: true },
);

export default Prescription;
