import express from "express";
import { login, register } from '../controllers/auth.controller'
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/register", authMiddleware, register);

router.post("/login", authMiddleware, login);

export default router;