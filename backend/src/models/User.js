import { DataTypes, Model } from "sequelize";
import bcrypt from "bcryptjs";
import sequelize from "../config/db.js";

export const USER_ROLES = [
  "Admin",
<<<<<<< HEAD
  "Doctor",
  "Card Room",
  "Emergency",
  "Laboratory",
  "Injection / Dressing",
  "Dispensary",
  "Drug Store",
  "Student",
=======
  "Clinic Head",
  "Card Room",
  "Emergency",
  "Laboratory",
  "Injection & Dressing",
  "Dispensary",
  "Drug Store",
  "Records",
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
];

class User extends Model {
  async comparePassword(password) {
    return bcrypt.compare(password, this.passwordHash);
  }
}

User.init(
  {
<<<<<<< HEAD
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false, field: "full_name" },
    email: { type: DataTypes.STRING(254), allowNull: false, unique: true, set(value) { this.setDataValue("email", value.toLowerCase().trim()); }, validate: { isEmail: true } },
    passwordHash: { type: DataTypes.TEXT, allowNull: false, field: "password_hash" },
    role: { type: DataTypes.STRING(50), allowNull: false, defaultValue: "Card Room" },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: "is_active" },
    clinicId: { type: DataTypes.INTEGER, allowNull: true, field: "clinic_id" },
    createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW, field: "created_at" },
=======
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING(120), allowNull: false },
    email: { type: DataTypes.STRING(254), allowNull: false, unique: true, set(value) { this.setDataValue("email", value.toLowerCase().trim()); }, validate: { isEmail: true } },
    passwordHash: { type: DataTypes.STRING(100), allowNull: false, field: "password_hash" },
    role: { type: DataTypes.ENUM(...USER_ROLES), allowNull: false, defaultValue: "Card Room" },
    isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: "is_active" },
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    defaultScope: { attributes: { exclude: ["passwordHash"] } },
    underscored: true,
<<<<<<< HEAD
    timestamps: false,
=======
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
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
