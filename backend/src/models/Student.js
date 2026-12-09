import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class Student extends Model {}

Student.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    matricNo: { type: DataTypes.STRING(40), allowNull: false, unique: true, field: "matric_no" },
    name: { type: DataTypes.STRING(120), allowNull: false },
    department: { type: DataTypes.STRING(120), allowNull: false },
    level: { type: DataTypes.STRING(20), allowNull: true },
    phone: { type: DataTypes.STRING(30), allowNull: true },
    status: { type: DataTypes.ENUM("Active", "Inactive", "Graduated"), allowNull: false, defaultValue: "Active" },
  },
  { sequelize, modelName: "Student", tableName: "students", underscored: true },
);

export default Student;
