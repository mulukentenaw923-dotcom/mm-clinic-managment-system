import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class LabRequest extends Model {}

LabRequest.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    testName: { type: DataTypes.STRING(160), allowNull: false, field: "test_name" },
    priority: { type: DataTypes.ENUM("Routine", "Urgent"), allowNull: false, defaultValue: "Routine" },
    status: { type: DataTypes.ENUM("Pending", "Collected", "In analysis", "Result ready"), allowNull: false, defaultValue: "Pending" },
    result: { type: DataTypes.TEXT, allowNull: true },
    notes: { type: DataTypes.TEXT, allowNull: true },
  },
  { sequelize, modelName: "LabRequest", tableName: "lab_requests", underscored: true },
);

export default LabRequest;
