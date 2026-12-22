import express from "express";
import { getCurrentUser, login, logout, refreshToken, register, getAllUsers } from "../controllers/auth.controller";
import { loginLimiter, registerLimiter, logoutLimiter, refreshTokenLimiter } from "../middleware/ratelimit.middleware";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";

const router = express.Router();

router.post("/register", registerLimiter, register);

router.post("/login", loginLimiter, login);

router.post("/refresh-token", refreshTokenLimiter, refreshToken);

router.post("/logout", logoutLimiter, logout);

router.get("/me", authMiddleware, getCurrentUser);

router.get(
    "/users",
    authMiddleware,
    authorize("admin"),
    getAllUsers
);

export default router;