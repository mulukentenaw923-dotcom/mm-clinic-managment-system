import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class DrugItem extends Model {}

DrugItem.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING(160), allowNull: false },
    batchNumber: { type: DataTypes.STRING(80), allowNull: false, unique: true, field: "batch_number" },
    quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
    reorderLevel: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: "reorder_level", validate: { min: 0 } },
    expiryDate: { type: DataTypes.DATEONLY, allowNull: true, field: "expiry_date" },
    unit: { type: DataTypes.STRING(40), allowNull: true },
  },
  { sequelize, modelName: "DrugItem", tableName: "drug_items", underscored: true },
);

export default DrugItem;
