import { QueueEntry, Visit } from "../models/index.js";
import { buildTicketNumber, resolvePriority } from "../services/queuePriorityService.js";

export async function createVisitRoute(req, res) {
  const { visitId, department, priority } = req.body;
  const visit = await Visit.findByPk(visitId);
  if (!visit) return res.status(404).json({ message: "Visit not found." });

  const queue = await QueueEntry.create({
    visitId,
    department,
    priority: resolvePriority(priority),
    ticketNumber: buildTicketNumber(department),
  });
  return res.status(201).json({ queue });
}

export async function getVisitRoute(req, res) {
  const visit = await Visit.findByPk(req.params.visitId, {
    include: [
      { association: "student" },
      { association: "queueEntries", order: [["queuedAt", "ASC"]] },
    ],
  });
  if (!visit) return res.status(404).json({ message: "Visit not found." });
  return res.json({ visit });
}
