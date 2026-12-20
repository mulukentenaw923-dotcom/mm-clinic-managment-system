import { Router } from "express";
import { body, param } from "express-validator";
import { createLabRequest, listLabRequests, updateLabRequest } from "../controllers/labController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/requests", asyncHandler(listLabRequests));
router.post(
  "/requests",
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Emergency", "Laboratory"),
=======
  allowRoles("Admin", "Clinic Head", "Emergency", "Laboratory"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  body("visitId").isUUID(),
  body("testName").trim().notEmpty().isLength({ max: 160 }),
  body("priority").optional().isIn(["Routine", "Urgent"]),
  validateRequest,
  asyncHandler(createLabRequest),
);
router.patch(
  "/requests/:id",
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Laboratory"),
=======
  allowRoles("Admin", "Clinic Head", "Laboratory"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  param("id").isUUID(),
  body("status").optional().isIn(["Pending", "Collected", "In analysis", "Result ready"]),
  body("result").optional().trim().isLength({ max: 10000 }),
  body("notes").optional().trim().isLength({ max: 5000 }),
  validateRequest,
  asyncHandler(updateLabRequest),
);
export default router;
