import express from "express";
import { login, logout, refreshToken, register } from "../controllers/auth.controller";
import { loginLimiter, registerLimiter, logoutLimiter, refreshTokenLimiter } from "../middleware/ratelimit.middleware";

const router = express.Router();

router.post("/register", registerLimiter, register);

router.post("/login", loginLimiter, login);

router.post("/refresh-token", refreshTokenLimiter, refreshToken);

router.post("/logout", logoutLimiter, logout);

export default router;