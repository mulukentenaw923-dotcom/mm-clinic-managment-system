import { Router } from "express";
import { body, param } from "express-validator";
import { addStock, listStock, updateStock } from "../controllers/drugStoreController.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();
router.use(authenticate, allowRoles("Admin", "Drug Store"));
router.get("/", asyncHandler(listStock));
router.post(
  "/",
  body("name").trim().notEmpty().isLength({ max: 160 }),
  body("batchNumber").trim().notEmpty().isLength({ max: 80 }),
  body("quantity").isInt({ min: 1 }).toInt(),
  body("reorderLevel").isInt({ min: 0 }).toInt(),
  body("expiryDate").isISO8601({ strict: true }),
  body("unit").optional().trim().isLength({ max: 40 }),
  validateRequest,
  asyncHandler(addStock),
);
router.patch(
  "/:id",
  param("id").isUUID(),
  body("quantity").optional().isInt({ min: 0 }),
  body("reorderLevel").optional().isInt({ min: 0 }),
  body("expiryDate").optional({ values: "falsy" }).isISO8601({ strict: true }),
  validateRequest,
  asyncHandler(updateStock),
);
export default router;
