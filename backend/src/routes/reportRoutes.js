import { Router } from "express";
import { query } from "express-validator";
import { getReports } from "../controllers/reportController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate, allowRoles("Admin", "Doctor", "Clinic Head"));
router.get(
  "/",
  query("from").optional().isISO8601(),
  query("to").optional().isISO8601(),
  validateRequest,
  asyncHandler(getReports),
);
export default router;
