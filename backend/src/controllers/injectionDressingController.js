import { InjectionDressingRecord } from "../models/index.js";

export async function listProcedureRecords(req, res) {
  const records = await InjectionDressingRecord.findAll({
    include: [{ association: "visit", include: [{ association: "student" }] }],
    order: [["createdAt", "ASC"]],
  });
  return res.json({ records });
}

export async function createProcedureRecord(req, res) {
  const record = await InjectionDressingRecord.create(req.body);
  return res.status(201).json({ record });
}

export async function updateProcedureRecord(req, res) {
  const record = await InjectionDressingRecord.findByPk(req.params.id);
  if (!record) return res.status(404).json({ message: "Procedure record not found." });
  const updates = { ...req.body };
  if (updates.status === "Completed") {
    updates.performedById = req.user.id;
    updates.performedAt = new Date();
  }
  await record.update(updates);
  return res.json({ record });
}
