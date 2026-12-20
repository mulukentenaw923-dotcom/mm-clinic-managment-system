import { Router } from "express";
import { body } from "express-validator";
import {
  createPrescription, dispensePrescription, listPrescriptions,
} from "../controllers/dispensaryController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/prescriptions", asyncHandler(listPrescriptions));
router.post(
  "/prescriptions",
  allowRoles("Admin", "Doctor", "Clinic Head", "Emergency"),
  body("visitId").isUUID(),
  body("medication").trim().notEmpty().isLength({ max: 160 }),
  body("quantity").isInt({ min: 1 }),
  body("dosage").optional().trim().isLength({ max: 100 }),
  body("instructions").optional().trim().isLength({ max: 5000 }),
  validateRequest,
  asyncHandler(createPrescription),
);
router.post(
  "/dispense",
  allowRoles("Admin", "Doctor", "Clinic Head", "Dispensary", "Drug Store"),
  body("prescriptionId").isUUID(),
  validateRequest,
  asyncHandler(dispensePrescription),
);
export default router;
