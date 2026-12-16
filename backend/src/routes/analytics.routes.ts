import { Router } from "express";
import { getDashboard } from "../controllers/analytics.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";

const router = Router();

router.get(
    "/dashboard",
    // authMiddleware,
    // authorize("admin", "user"),
    getDashboard
);

export default router;
