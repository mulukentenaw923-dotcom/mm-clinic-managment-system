import { Router } from "express";
import { body } from "express-validator";
import { login, profile, register } from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.post(
  "/register",
  body("name").trim().isLength({ min: 2, max: 120 }),
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 8, max: 72 }),
  validateRequest,
  asyncHandler(register),
);
router.post(
  "/login",
  body("email").isEmail().normalizeEmail(),
  body("password").notEmpty(),
  validateRequest,
  asyncHandler(login),
);
router.get("/profile", authenticate, asyncHandler(profile));

export default router;
