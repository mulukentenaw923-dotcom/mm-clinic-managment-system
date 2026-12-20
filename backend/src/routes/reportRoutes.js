import { Router } from "express";
import { query } from "express-validator";
import { getReports } from "../controllers/reportController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
<<<<<<< HEAD
router.use(authenticate, allowRoles("Admin", "Doctor", "Clinic Head"));
=======
router.use(authenticate, allowRoles("Admin", "Clinic Head"));
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
router.get(
  "/",
  query("from").optional().isISO8601(),
  query("to").optional().isISO8601(),
  validateRequest,
  asyncHandler(getReports),
);
export default router;
