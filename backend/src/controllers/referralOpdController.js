import { Op } from "sequelize";
import { OpdRegisterEntry, Referral, Visit } from "../models/index.js";

export async function listReferrals(req, res) {
  const referrals = await Referral.findAll({
    include: [{ association: "visit", include: [{ association: "student" }] }],
    order: [["referredAt", "DESC"]],
  });
  return res.json({ referrals });
}

export async function createReferral(req, res) {
  const visit = await Visit.findByPk(req.body.visitId);
  if (!visit) return res.status(404).json({ message: "Visit not found." });
  const referral = await Referral.create({
    ...req.body,
    createdById: req.user.id,
  });
  await visit.update({ status: "Referred" });
  return res.status(201).json({ referral });
}

export async function listOpdRecords(req, res) {
  const where = {};
  if (req.query.query) {
    where.opdNumber = { [Op.iLike]: `%${String(req.query.query).trim()}%` };
  }
  const entries = await OpdRegisterEntry.findAll({
    where,
    include: [{ association: "visit", include: [{ association: "student" }] }],
    order: [["registeredAt", "DESC"]],
    limit: 500,
  });
  return res.json({ entries });
}
