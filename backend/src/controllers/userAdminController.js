import { User, USER_ROLES } from "../models/index.js";

const safeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  isActive: user.isActive,
  createdAt: user.createdAt,
});

export async function listUsers(req, res) {
  const users = await User.findAll({ order: [["name", "ASC"]] });
  return res.json({ users: users.map(safeUser), roles: USER_ROLES });
}

export async function createUser(req, res) {
  const { name, email, password, role } = req.body;
  const user = await User.create({
    name: name.trim(),
    email,
    passwordHash: password,
    role,
  });
  return res.status(201).json({ user: safeUser(user) });
}

export async function updateUser(req, res) {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found." });
  if (req.user.id === user.id && req.body.isActive === false) {
    return res.status(400).json({ message: "You cannot deactivate your own account." });
  }
  const updates = {};
  for (const field of ["name", "email", "role", "isActive"]) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }
  if (req.body.password) updates.passwordHash = req.body.password;
  await user.update(updates);
  return res.json({ user: safeUser(user) });
}
