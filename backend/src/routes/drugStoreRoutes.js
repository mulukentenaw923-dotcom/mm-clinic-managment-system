import { Router } from "express";
import { body, param } from "express-validator";
import { addStock, listStock, updateStock } from "../controllers/drugStoreController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/", asyncHandler(listStock));
router.post(
  "/",
  allowRoles("Admin", "Doctor", "Clinic Head", "Drug Store"),
  body("name").trim().notEmpty().isLength({ max: 160 }),
  body("batchNumber").trim().notEmpty().isLength({ max: 80 }),
  body("quantity").isInt({ min: 0 }),
  body("reorderLevel").optional().isInt({ min: 0 }),
  body("expiryDate").optional({ values: "falsy" }).isISO8601({ strict: true }),
  body("unit").optional().trim().isLength({ max: 40 }),
  validateRequest,
  asyncHandler(addStock),
);
router.patch(
  "/:id",
  allowRoles("Admin", "Doctor", "Clinic Head", "Drug Store"),
  param("id").isUUID(),
  body("quantity").optional().isInt({ min: 0 }),
  body("reorderLevel").optional().isInt({ min: 0 }),
  body("expiryDate").optional({ values: "falsy" }).isISO8601({ strict: true }),
  validateRequest,
  asyncHandler(updateStock),
);
export default router;
