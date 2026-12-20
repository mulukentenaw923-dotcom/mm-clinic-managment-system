import { Op, fn, col, literal } from "sequelize";
import { LabRequest, QueueEntry, Visit } from "../models/index.js";

export async function buildReports({ from, to }) {
  const visitWhere = {};
  const queueWhere = {};
  if (from || to) {
    visitWhere.visitDate = {};
    queueWhere.createdAt = {};
    if (from) {
      visitWhere.visitDate[Op.gte] = new Date(from);
      queueWhere.createdAt[Op.gte] = new Date(from);
    }
    if (to) {
      const end = new Date(to);
      end.setHours(23, 59, 59, 999);
      visitWhere.visitDate[Op.lte] = end;
      queueWhere.createdAt[Op.lte] = end;
    }
  }

  const [totalVisits, completedVisits, emergencyCases, labTests, departments] = await Promise.all([
    Visit.count({ where: visitWhere }),
    Visit.count({ where: { ...visitWhere, status: "Completed" } }),
    QueueEntry.count({ where: { ...queueWhere, priority: "Emergency" } }),
    LabRequest.count(),
    QueueEntry.findAll({
      attributes: ["department", [fn("COUNT", col("id")), "count"]],
      where: queueWhere,
      group: ["department"],
      raw: true,
    }),
  ]);
  return {
    totalVisits,
    emergencyCases,
    labTests,
    departments,
    dischargeRate: totalVisits ? Math.round((completedVisits / totalVisits) * 100) : 0,
    generatedAt: new Date().toISOString(),
  };
}
