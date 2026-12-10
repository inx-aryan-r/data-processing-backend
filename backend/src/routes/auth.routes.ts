import express from "express";
import { login, refreshToken, register } from "../controllers/auth.controller";
import { loginLimiter, registerLimiter } from "../middleware/ratelimit.middleware";

const router = express.Router();

router.post("/register", registerLimiter, register);

router.post("/login", loginLimiter, login);

router.post("/refresh-token", refreshToken);

export default router;