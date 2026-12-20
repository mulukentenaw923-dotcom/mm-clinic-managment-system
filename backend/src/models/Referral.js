import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

class Referral extends Model {}

Referral.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    destination: { type: DataTypes.STRING(180), allowNull: false },
    reason: { type: DataTypes.TEXT, allowNull: false },
    status: { type: DataTypes.ENUM("Referred", "Received", "Closed"), allowNull: false, defaultValue: "Referred" },
    referredAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW, field: "referred_at" },
  },
  { sequelize, modelName: "Referral", tableName: "referrals", underscored: true },
);

export default Referral;
