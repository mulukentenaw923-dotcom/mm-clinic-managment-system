import { Router } from "express";
import { body, param } from "express-validator";
import { createUser, listUsers, updateUser } from "../controllers/userAdminController.js";
import { USER_ROLES } from "../models/User.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate, allowRoles("Admin"));
router.get("/", asyncHandler(listUsers));
router.post(
  "/",
  body("name").trim().isLength({ min: 2, max: 120 }),
  body("email").isEmail().normalizeEmail(),
  body("password").isLength({ min: 8, max: 72 }),
  body("role").isIn(USER_ROLES),
  validateRequest,
  asyncHandler(createUser),
);
router.patch(
  "/:id",
<<<<<<< HEAD
  param("id").isInt({ min: 1 }).toInt(),
=======
  param("id").isUUID(),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  body("name").optional().trim().isLength({ min: 2, max: 120 }),
  body("email").optional().isEmail().normalizeEmail(),
  body("password").optional().isLength({ min: 8, max: 72 }),
  body("role").optional().isIn(USER_ROLES),
  body("isActive").optional().isBoolean().toBoolean(),
  validateRequest,
  asyncHandler(updateUser),
);
export default router;
