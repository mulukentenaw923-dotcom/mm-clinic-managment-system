import { Op } from "sequelize";
import { Student } from "../models/index.js";

export async function listStudents(req, res) {
  const query = String(req.query.query || "").trim();
  const where = query
    ? {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { matricNo: { [Op.iLike]: `%${query}%` } },
        ],
      }
    : {};
  const students = await Student.findAll({
    where,
    order: [["name", "ASC"]],
    limit: 50,
  });
  return res.json({ students });
}

export async function getStudent(req, res) {
  const student = await Student.findByPk(req.params.id, {
    include: [{ association: "visits", limit: 10, order: [["visitDate", "DESC"]] }],
  });
  if (!student) return res.status(404).json({ message: "Student not found." });
  return res.json({ student });
}

export async function createStudent(req, res) {
  const student = await Student.create(req.body);
  return res.status(201).json({ student });
}
