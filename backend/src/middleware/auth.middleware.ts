import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import Session from "../models/session.model";

interface TokenPayload extends jwt.JwtPayload {
    id: string;
    role: string;
    sessionId: string;
    type: "access" | "refresh";
}

export async function authMiddleware(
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
            !payload.sessionId ||
            payload.type !== "access"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid access token"
            });
        }

        const session = await Session.findOne({
            sessionId: payload.sessionId,
            userId: payload.id,
            revokedAt: null,
            expiresAt: { $gt: new Date() }
        });

        if(!session) {
            return res.status(401).json({
                success: false,
                message: "Session is invalid or expired. Please login again."
            })
        }

        req.user = {
            userId: payload.id,
            role: payload.role,
            sessionId: payload.sessionId
        };

        next();

    } catch (error) {
    if (
        error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.TokenExpiredError
    ) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token"
        });
    }

    next(error);
}
}