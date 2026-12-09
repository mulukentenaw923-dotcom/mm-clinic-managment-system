import { Op } from "sequelize";
import { DrugItem, Prescription } from "../models/index.js";

export async function listPrescriptions(req, res) {
  const prescriptions = await Prescription.findAll({
    where: req.query.status ? { status: req.query.status } : {},
    include: [{ association: "visit", include: [{ association: "student" }] }],
    order: [["createdAt", "ASC"]],
  });
  return res.json({ prescriptions });
}

export async function createPrescription(req, res) {
  const prescription = await Prescription.create({
    ...req.body,
    prescribedById: req.user.id,
  });
  return res.status(201).json({ prescription });
}

export async function dispensePrescription(req, res) {
  const prescription = await Prescription.findByPk(req.body.prescriptionId);
  if (!prescription) return res.status(404).json({ message: "Prescription not found." });
  if (prescription.status !== "Pending") {
    return res.status(409).json({ message: "This prescription has already been processed." });
  }

  const transaction = await Prescription.sequelize.transaction();
  try {
    const items = await DrugItem.findAll({
      where: {
        name: { [Op.iLike]: prescription.medication.split(" ")[0] + "%" },
        quantity: { [Op.gte]: prescription.quantity },
      },
      order: [["expiryDate", "ASC"]],
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    const item = items[0];
    if (!item) {
      await transaction.rollback();
      return res.status(409).json({ message: "Insufficient matching medicine stock." });
    }

    await item.decrement("quantity", { by: prescription.quantity, transaction });
    await prescription.update({
      status: "Dispensed",
      dispensedById: req.user.id,
      dispensedAt: new Date(),
    }, { transaction });
    await transaction.commit();
    return res.json({ prescription });
  } catch (error) {
    if (!transaction.finished) await transaction.rollback();
    throw error;
  }
}
