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
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Drug Store"),
=======
  allowRoles("Admin", "Clinic Head", "Drug Store"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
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
<<<<<<< HEAD
  allowRoles("Admin", "Doctor", "Clinic Head", "Drug Store"),
=======
  allowRoles("Admin", "Clinic Head", "Drug Store"),
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  param("id").isUUID(),
  body("quantity").optional().isInt({ min: 0 }),
  body("reorderLevel").optional().isInt({ min: 0 }),
  body("expiryDate").optional({ values: "falsy" }).isISO8601({ strict: true }),
  validateRequest,
  asyncHandler(updateStock),
);
export default router;
