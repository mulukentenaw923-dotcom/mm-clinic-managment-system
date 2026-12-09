import { Router } from "express";
import { body, param } from "express-validator";
import { createVisitRoute, getVisitRoute } from "../controllers/routingController.js";
import { DEPARTMENTS } from "../models/QueueEntry.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.post(
  "/",
  body("visitId").isUUID(),
  body("department").isIn(DEPARTMENTS),
  body("priority").optional().isIn(["Routine", "Urgent", "Emergency"]),
  validateRequest,
  asyncHandler(createVisitRoute),
);
router.get("/:visitId", param("visitId").isUUID(), validateRequest, asyncHandler(getVisitRoute));
export default router;
