import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import analyticsRoutes from "./routes/analytics.routes";
import authRoutes from "./routes/auth.routes";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());

app.use(cookieParser());

app.use("/api/analytics", analyticsRoutes);

app.use("/api/auth", authRoutes);   

app.get("/health", (_req, res) => {
    return res.status(200).json({
        success: true,
        message: "Data Processing Backend is running successfully"
    });
});

export default app;