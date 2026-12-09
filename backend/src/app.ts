import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import analyticsRoutes from "./routes/analytics.routes";
import registerRoutes from "./routes/auth.routes"

dotenv.config();

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.get("/health", (_req, res) => {
    return res.status(200).json({
        success: true,
        message: "Data Processing Backend is running successfully"
    });
});

app.use("/api/auth", registerRoutes)

// Analytics routes
app.use("/api/analytics", analyticsRoutes);

export default app;
