import { Router } from "express";
import { body, param } from "express-validator";
import { createStudent, getStudent, listStudents } from "../controllers/studentController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/", asyncHandler(listStudents));
router.get("/:id", param("id").isUUID(), validateRequest, asyncHandler(getStudent));
router.post(
  "/",
  allowRoles("Admin", "Card Room"),
  body("matricNo").trim().notEmpty().isLength({ max: 40 }),
  body("name").trim().notEmpty().isLength({ max: 120 }),
  body("department").trim().notEmpty().isLength({ max: 120 }),
  body("level").optional().trim().isLength({ max: 20 }),
  body("phone").optional().trim().isLength({ max: 30 }),
  validateRequest,
  asyncHandler(createStudent),
);
export default router;
