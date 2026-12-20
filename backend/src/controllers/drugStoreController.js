import { DrugItem } from "../models/index.js";

export async function listStock(req, res) {
  const stock = await DrugItem.findAll({
    order: [["name", "ASC"]],
    limit: 500,
  });
  return res.json({ stock });
}

export async function addStock(req, res) {
  const {
    name, batchNumber, quantity, reorderLevel, expiryDate,
  } = req.body;
  const item = await DrugItem.create({
    name,
    batchNumber,
    quantity,
    reorderLevel,
    expiryDate,
  });
  return res.status(201).json({ item });
}

export async function updateStock(req, res) {
  const item = await DrugItem.findByPk(req.params.id);
  if (!item) return res.status(404).json({ message: "Stock item not found." });
  await item.update(req.body);
  return res.json({ item });
}
