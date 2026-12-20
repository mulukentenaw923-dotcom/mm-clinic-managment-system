import { Router } from "express";
import { body } from "express-validator";
import { dispensePrescription } from "../controllers/dispensaryController.js";
import { listStock } from "../controllers/drugStoreController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/stock", asyncHandler(listStock));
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
