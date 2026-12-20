import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db.js";

export const DEPARTMENTS = [
  "Card Room", "Emergency", "Laboratory", "Injection & Dressing",
  "Dispensary", "Drug Store", "Records",
];

class QueueEntry extends Model {}

QueueEntry.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    ticketNumber: { type: DataTypes.STRING(30), allowNull: false, field: "ticket_number" },
    department: { type: DataTypes.ENUM(...DEPARTMENTS), allowNull: false },
    priority: { type: DataTypes.ENUM("Routine", "Urgent", "Emergency"), allowNull: false, defaultValue: "Routine" },
    status: { type: DataTypes.ENUM("Waiting", "Called", "In progress", "Completed", "Cancelled"), allowNull: false, defaultValue: "Waiting" },
    queuedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW, field: "queued_at" },
    calledAt: { type: DataTypes.DATE, allowNull: true, field: "called_at" },
    completedAt: { type: DataTypes.DATE, allowNull: true, field: "completed_at" },
  },
  { sequelize, modelName: "QueueEntry", tableName: "queue_entries", underscored: true },
);

export default QueueEntry;
