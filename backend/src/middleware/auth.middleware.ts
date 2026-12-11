import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import Session from "../models/session.model";
import AppError from "../utils/AppError";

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
            throw new AppError("Authentication required", 401);
        }

        const decoded = jwt.verify(
            accessToken,
            process.env.ACCESS_TOKEN_SECRET!
        );

        if (typeof decoded === "string") {
            throw new AppError("Invalid token", 401);
        }

        const payload = decoded as TokenPayload;

        if (
            !payload.id ||
            !payload.role ||
            !payload.sessionId ||
            payload.type !== "access"
        ) {
            throw new AppError("Invalid access token", 401);
        }

        const session = await Session.findOne({
            sessionId: payload.sessionId,
            userId: payload.id,
            revokedAt: null,
            expiresAt: { $gt: new Date() }
        });

        if(!session) {
            throw new AppError("Session is invalid or expired. Please login again.", 401);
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
        return next(
            new AppError("Invalid or expired access token", 401)
        );
    }

    return next(error);
}
}