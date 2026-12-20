import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class Visit extends Model {}

Visit.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    visitNumber: { type: DataTypes.STRING(30), allowNull: false, unique: true, field: "visit_number" },
    complaint: { type: DataTypes.TEXT, allowNull: true },
    diagnosis: { type: DataTypes.TEXT, allowNull: true },
    status: { type: DataTypes.ENUM("In progress", "Completed", "Referred"), allowNull: false, defaultValue: "In progress" },
    visitDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW, field: "visit_date" },
  },
  { sequelize, modelName: "Visit", tableName: "visits", underscored: true },
);

export default Visit;
