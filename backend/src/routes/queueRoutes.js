import { Router } from "express";
import { body, param } from "express-validator";
import { createQueueTicket, listQueues, updateQueueStatus } from "../controllers/queueController.js";
import { DEPARTMENTS } from "../models/QueueEntry.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/", asyncHandler(listQueues));
router.post(
  "/",
  body("department").isIn(DEPARTMENTS),
  body("studentId").optional().isUUID(),
  body("visitId").optional().isUUID(),
  body("priority").optional().isIn(["Routine", "Urgent", "Emergency"]),
  body("complaint").optional().trim().isLength({ max: 5000 }),
  validateRequest,
  asyncHandler(createQueueTicket),
);
router.patch(
  "/:id",
  param("id").isUUID(),
  body("status").isIn(["Waiting", "Called", "In progress", "Completed", "Cancelled"]),
  validateRequest,
  asyncHandler(updateQueueStatus),
);
export default router;
