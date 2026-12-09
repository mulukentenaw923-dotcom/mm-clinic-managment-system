import { User } from "../models/index.js";
import { generateToken } from "../utils/generateToken.js";

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

export async function register(req, res) {
  const { name, email, password } = req.body;
  const user = await User.create({
    name: name.trim(),
    email,
    passwordHash: password,
    role: "Card Room",
  });
  return res.status(201).json({
    message: "Account created. An administrator can update your role.",
    user: publicUser(user),
  });
}

export async function login(req, res) {
  const user = await User.unscoped().findOne({
    where: { email: String(req.body.email).toLowerCase().trim() },
  });
  if (!user || !user.isActive || !(await user.comparePassword(req.body.password))) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  return res.json({ token: generateToken(user), user: publicUser(user) });
}

export async function profile(req, res) {
  return res.json({ user: publicUser(req.user) });
}
