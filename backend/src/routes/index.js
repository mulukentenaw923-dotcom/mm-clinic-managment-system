import { Router } from "express";
import authRoutes from "./authRoutes.js";
import studentRoutes from "./studentRoutes.js";
import queueRoutes from "./queueRoutes.js";
import routingRoutes from "./routingRoutes.js";
import labRoutes from "./labRoutes.js";
import injectionDressingRoutes from "./injectionDressingRoutes.js";
import dispensaryRoutes from "./dispensaryRoutes.js";
import drugStoreRoutes from "./drugStoreRoutes.js";
import pharmacyRoutes from "./pharmacyRoutes.js";
import reportRoutes from "./reportRoutes.js";
import userAdminRoutes from "./userAdminRoutes.js";
import { referrals, records } from "./referralOpdRoutes.js";

const router = Router();

router.get("/health", (req, res) => res.json({ status: "ok" }));
router.use("/auth", authRoutes);
router.use("/students", studentRoutes);
router.use("/queues", queueRoutes);
router.use("/routing", routingRoutes);
router.use("/lab", labRoutes);
router.use("/injection-dressing", injectionDressingRoutes);
router.use("/dispensary", dispensaryRoutes);
router.use("/drug-store/stock", drugStoreRoutes);
router.use("/pharmacy", pharmacyRoutes);
router.use("/records", records);
router.use("/referrals", referrals);
router.use("/reports", reportRoutes);
router.use("/users", userAdminRoutes);

export default router;
