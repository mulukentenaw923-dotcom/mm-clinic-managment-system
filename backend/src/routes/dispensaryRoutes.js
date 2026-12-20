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
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Emergency"),
=======
  allowRoles("Admin", "Clinic Head", "Emergency"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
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
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Dispensary", "Drug Store"),
=======
  allowRoles("Admin", "Clinic Head", "Dispensary", "Drug Store"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  body("prescriptionId").isUUID(),
  validateRequest,
  asyncHandler(dispensePrescription),
);
export default router;
