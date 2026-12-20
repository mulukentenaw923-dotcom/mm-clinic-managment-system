import { DataTypes, Model } from "sequelize";
import bcrypt from "bcryptjs";
import sequelize from "../config/db.js";

export const USER_ROLES = [
  "Admin",
  "Doctor",
  "Card Room",
  "Emergency",
  "Laboratory",
  "Injection / Dressing",
  "Dispensary",
  "Drug Store",
  "Student",
];

class User extends Model {
  async comparePassword(password) {
    return bcrypt.compare(password, this.passwordHash);
  }
}

User.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false, field: "full_name" },
    email: { type: DataTypes.STRING(254), allowNull: false, unique: true, set(value) { this.setDataValue("email", value.toLowerCase().trim()); }, validate: { isEmail: true } },
    passwordHash: { type: DataTypes.TEXT, allowNull: false, field: "password_hash" },
    role: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "Card Room" },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: "is_active" },
    clinicId: { type: DataTypes.INTEGER, allowNull: true, field: "clinic_id" },
    createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW, field: "created_at" },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    defaultScope: { attributes: { exclude: ["passwordHash"] } },
    underscored: true,
    timestamps: false,
  },
);

User.beforeCreate(async (user) => {
  user.passwordHash = await bcrypt.hash(user.passwordHash, 12);
});
User.beforeUpdate(async (user) => {
  if (user.changed("passwordHash")) {
    user.passwordHash = await bcrypt.hash(user.passwordHash, 12);
  }
});

export default User;
