import { DataTypes, Model } from "sequelize";
import bcrypt from "bcryptjs";
import sequelize from "../config/db.js";

export const USER_ROLES = [
  "Admin",
  "Clinic Head",
  "Card Room",
  "Emergency",
  "Laboratory",
  "Injection & Dressing",
  "Dispensary",
  "Drug Store",
  "Records",
];

class User extends Model {
  async comparePassword(password) {
    return bcrypt.compare(password, this.passwordHash);
  }
}

User.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false },
    email: { type: DataTypes.STRING(254), allowNull: false, unique: true, set(value) { this.setDataValue("email", value.toLowerCase().trim()); }, validate: { isEmail: true } },
    passwordHash: { type: DataTypes.STRING(100), allowNull: false, field: "password_hash" },
    role: { type: DataTypes.ENUM(...USER_ROLES), allowNull: false, defaultValue: "Card Room" },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: "is_active" },
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    defaultScope: { attributes: { exclude: ["passwordHash"] } },
    underscored: true,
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
