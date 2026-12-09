
import { Router } from "express";
import { getDashboard } from "../controllers/analytics.controller";
import { dashboardQuerySchema } from "../validators/analytics.validator";

const router = Router();

router.get(
    "/dashboard",
    // authenticate,
    // authorize("admin", "user")
    getDashboard
);

export default router;
