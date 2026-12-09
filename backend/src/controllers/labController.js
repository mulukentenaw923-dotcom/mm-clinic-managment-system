import { LabRequest, Visit } from "../models/index.js";

export async function listLabRequests(req, res) {
  const requests = await LabRequest.findAll({
    include: [{
      association: "visit",
      include: [{ association: "student", attributes: ["id", "name", "matricNo", "department"] }],
    }],
    order: [["createdAt", "DESC"]],
    limit: 200,
  });
  return res.json({ requests });
}

export async function createLabRequest(req, res) {
  const visit = await Visit.findByPk(req.body.visitId);
  if (!visit) return res.status(404).json({ message: "Visit not found." });
  const request = await LabRequest.create({
    ...req.body,
    requestedById: req.user.id,
  });
  return res.status(201).json({ request });
}

export async function updateLabRequest(req, res) {
  const request = await LabRequest.findByPk(req.params.id);
  if (!request) return res.status(404).json({ message: "Lab request not found." });
  await request.update(req.body);
  return res.json({ request });
}
