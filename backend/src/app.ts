import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import analyticsRoutes from "./routes/analytics.routes";
import authRoutes from "./routes/auth.routes"
import { apiLimiter } from "./middleware/ratelimit.middleware";
import errorMiddleware from "./middleware/error.middleware";


dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// app.use("/api", apiLimiter);

app.get("/health", (_req, res) => {
    return res.status(200).json({
        success: true,
        message: "Data Processing Backend is running successfully"
    });
});

app.use("/api/auth", authRoutes)

// Analytics routes
app.use("/api/analytics", apiLimiter, analyticsRoutes);

app.use(errorMiddleware)

export default app;
