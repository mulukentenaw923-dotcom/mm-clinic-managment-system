import { Router } from "express";
import { body, param } from "express-validator";
import {
  createProcedureRecord, listProcedureRecords, updateProcedureRecord,
} from "../controllers/injectionDressingController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/records", asyncHandler(listProcedureRecords));
router.post(
  "/records",
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Emergency", "Injection / Dressing", "Injection & Dressing"),
=======
  allowRoles("Admin", "Clinic Head", "Emergency", "Injection & Dressing"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  body("visitId").isUUID(),
  body("procedure").trim().notEmpty().isLength({ max: 160 }),
  body("notes").optional().trim().isLength({ max: 5000 }),
  validateRequest,
  asyncHandler(createProcedureRecord),
);
router.patch(
  "/records/:id",
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Injection / Dressing", "Injection & Dressing"),
=======
  allowRoles("Admin", "Clinic Head", "Injection & Dressing"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  param("id").isUUID(),
  body("status").isIn(["Waiting", "Completed"]),
  body("notes").optional().trim().isLength({ max: 5000 }),
  validateRequest,
  asyncHandler(updateProcedureRecord),
);
export default router;
