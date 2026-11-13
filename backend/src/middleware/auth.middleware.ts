import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
    user?: {
        id: string;
        role: "admin" | "user";
    };
}

const authenticate = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication required",
        });
    }

    const accessToken = authHeader.slice(7).trim();

    if (!accessToken) {
        return res.status(401).json({
            success: false,
            message: "Authentication required",
        });
    }

    const secret = process.env.ACCESS_TOKEN_SECRET;

    if (!secret) {
        return next(new Error("ACCESS_TOKEN_SECRET is not configured"));
    }

    try {
        const decoded = jwt.verify(accessToken, secret, {
            algorithms: ["HS256"],
        });

        if (
            typeof decoded === "string" ||
            typeof decoded.sub !== "string" ||
            (decoded.role !== "admin" && decoded.role !== "user")
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid access token",
            });
        }

        req.user = {
            id: decoded.sub,
            role: decoded.role,
        };

        return next();

    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token",
        });
    }
};

export default authenticate;