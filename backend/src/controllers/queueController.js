import { randomUUID } from "node:crypto";
import {
  QueueEntry, Student, Visit, sequelize,
} from "../models/index.js";
import { buildTicketNumber, resolvePriority } from "../services/queuePriorityService.js";
import { createOpdEntry } from "../services/opdSyncService.js";

export async function listQueues(req, res) {
  const where = {};
  if (req.query.department) where.department = req.query.department;
  if (req.query.status) where.status = req.query.status;
  const entries = await QueueEntry.findAll({
    where,
    include: [{
      association: "visit",
      include: [{ association: "student", attributes: ["id", "matricNo", "name", "department"] }],
    }],
    order: [
      [sequelize.literal(`CASE "QueueEntry"."priority" WHEN 'Emergency' THEN 0 WHEN 'Urgent' THEN 1 ELSE 2 END`), "ASC"],
      ["queuedAt", "ASC"],
    ],
    limit: 200,
  });
  return res.json({ queues: entries });
}

export async function createQueueTicket(req, res) {
  const transaction = await sequelize.transaction();
  try {
    const { studentId, visitId, department, complaint, priority } = req.body;
    let visit = visitId ? await Visit.findByPk(visitId, { transaction }) : null;

    if (visitId && !visit) {
      await transaction.rollback();
      return res.status(404).json({ message: "Visit not found." });
    }

    if (!visit) {
      const student = await Student.findByPk(studentId, { transaction });
      if (!student || student.status !== "Active") {
        await transaction.rollback();
        return res.status(404).json({ message: "Active student not found." });
      }
      visit = await Visit.create({
        studentId: student.id,
        createdById: req.user.id,
        visitNumber: `VIS-${randomUUID().slice(0, 8).toUpperCase()}`,
        complaint,
      }, { transaction });
      await createOpdEntry(visit, transaction);
    }

    const entry = await QueueEntry.create({
      visitId: visit.id,
      department,
      priority: resolvePriority(priority),
      ticketNumber: buildTicketNumber(department),
    }, { transaction });
    await transaction.commit();

    const created = await QueueEntry.findByPk(entry.id, {
      include: [{ association: "visit", include: [{ association: "student" }] }],
    });
    return res.status(201).json({ queue: created });
  } catch (error) {
    if (!transaction.finished) await transaction.rollback();
    throw error;
  }
}

export async function updateQueueStatus(req, res) {
  const entry = await QueueEntry.findByPk(req.params.id);
  if (!entry) return res.status(404).json({ message: "Queue entry not found." });
  const { status } = req.body;
  const updates = { status };
  if (status === "Called") updates.calledAt = new Date();
  if (status === "Completed" || status === "Cancelled") updates.completedAt = new Date();
  await entry.update(updates);
  return res.json({ queue: entry });
}
