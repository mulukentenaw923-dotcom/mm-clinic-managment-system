import sequelize from "../config/db.js";
import User, { USER_ROLES } from "./User.js";
import Student from "./Student.js";
import Visit from "./Visit.js";
import QueueEntry from "./QueueEntry.js";
import LabRequest from "./LabRequest.js";
import Prescription from "./Prescription.js";
import InjectionDressingRecord from "./InjectionDressingRecord.js";
import Referral from "./Referral.js";
import OpdRegisterEntry from "./OpdRegisterEntry.js";
import DrugItem from "./DrugItem.js";

Student.hasMany(Visit, { foreignKey: { name: "studentId", allowNull: false }, as: "visits" });
Visit.belongsTo(Student, { foreignKey: { name: "studentId", allowNull: false }, as: "student" });
User.hasMany(Visit, { foreignKey: "createdById", as: "createdVisits" });
Visit.belongsTo(User, { foreignKey: "createdById", as: "createdBy" });

Visit.hasMany(QueueEntry, { foreignKey: { name: "visitId", allowNull: false }, as: "queueEntries" });
QueueEntry.belongsTo(Visit, { foreignKey: { name: "visitId", allowNull: false }, as: "visit" });
Visit.hasMany(LabRequest, { foreignKey: "visitId", as: "labRequests" });
LabRequest.belongsTo(Visit, { foreignKey: "visitId", as: "visit" });
User.hasMany(LabRequest, { foreignKey: "requestedById", as: "labRequestsCreated" });
LabRequest.belongsTo(User, { foreignKey: "requestedById", as: "requestedBy" });
Visit.hasMany(Prescription, { foreignKey: "visitId", as: "prescriptions" });
Prescription.belongsTo(Visit, { foreignKey: "visitId", as: "visit" });
User.hasMany(Prescription, { foreignKey: "prescribedById", as: "prescriptionsCreated" });
Prescription.belongsTo(User, { foreignKey: "prescribedById", as: "prescribedBy" });
User.hasMany(Prescription, { foreignKey: "dispensedById", as: "dispensedPrescriptions" });
Prescription.belongsTo(User, { foreignKey: "dispensedById", as: "dispensedBy" });
Visit.hasMany(InjectionDressingRecord, { foreignKey: "visitId", as: "procedures" });
InjectionDressingRecord.belongsTo(Visit, { foreignKey: "visitId", as: "visit" });
User.hasMany(InjectionDressingRecord, { foreignKey: "performedById", as: "proceduresPerformed" });
InjectionDressingRecord.belongsTo(User, { foreignKey: "performedById", as: "performedBy" });
Visit.hasMany(Referral, { foreignKey: "visitId", as: "referrals" });
Referral.belongsTo(Visit, { foreignKey: "visitId", as: "visit" });
User.hasMany(Referral, { foreignKey: "createdById", as: "referralsCreated" });
Referral.belongsTo(User, { foreignKey: "createdById", as: "createdBy" });
Visit.hasOne(OpdRegisterEntry, { foreignKey: "visitId", as: "opdEntry" });
OpdRegisterEntry.belongsTo(Visit, { foreignKey: "visitId", as: "visit" });

export {
  sequelize,
  User,
  USER_ROLES,
  Student,
  Visit,
  QueueEntry,
  LabRequest,
  Prescription,
  InjectionDressingRecord,
  Referral,
  OpdRegisterEntry,
  DrugItem,
};
