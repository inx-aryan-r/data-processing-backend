import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface TokenPayload extends jwt.JwtPayload {
    id: string;
    role: string;
    type: "access" | "refresh";
}

export function authMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const accessToken = req.cookies?.accessToken;

        if (!accessToken) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        const decoded = jwt.verify(
            accessToken,
            process.env.ACCESS_TOKEN_SECRET!
        );

        if (typeof decoded === "string") {
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }

        const payload = decoded as TokenPayload;

        if (
            !payload.id ||
            !payload.role ||
            payload.type !== "access"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid access token"
            });
        }

        req.user = {
            userId: payload.id,
            role: payload.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token"
        });
    }
}