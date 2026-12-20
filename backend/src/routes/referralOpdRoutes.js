import { Router } from "express";
import { body, param } from "express-validator";
import {
  createReferral, listOpdRecords, listReferrals,
} from "../controllers/referralOpdController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const referrals = Router();
referrals.use(authenticate);
referrals.get("/", asyncHandler(listReferrals));
referrals.post(
  "/",
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Emergency", "Card Room"),
=======
  allowRoles("Admin", "Clinic Head", "Emergency", "Card Room"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  body("visitId").isUUID(),
  body("destination").trim().notEmpty().isLength({ max: 180 }),
  body("reason").trim().notEmpty().isLength({ max: 5000 }),
  validateRequest,
  asyncHandler(createReferral),
);

const records = Router();
records.use(authenticate);
records.get("/opd", asyncHandler(listOpdRecords));

export { referrals, records };
