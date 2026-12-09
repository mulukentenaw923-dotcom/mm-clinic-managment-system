import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class InjectionDressingRecord extends Model {}

InjectionDressingRecord.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    procedure: { type: DataTypes.STRING(160), allowNull: false },
    notes: { type: DataTypes.TEXT, allowNull: true },
    status: { type: DataTypes.ENUM("Waiting", "Completed"), allowNull: false, defaultValue: "Waiting" },
    performedAt: { type: DataTypes.DATE, allowNull: true, field: "performed_at" },
  },
  { sequelize, modelName: "InjectionDressingRecord", tableName: "injection_dressing_records", underscored: true },
);

export default InjectionDressingRecord;
