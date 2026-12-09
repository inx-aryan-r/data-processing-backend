import express from "express";
import { login, register } from "../controllers/auth.controller";
import { authLimiter } from "../middleware/ratelimit.middleware";

const router = express.Router();

router.post("/register", authLimiter, register);

router.post("/login", authLimiter, login);

export default router;
