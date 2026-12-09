import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken'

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

        const decoded = jwt.verify(accessToken, process.env.JWT_SECRET!)

        req.user = {
            userId: decoded.id,
            role: decoded.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired access token"
        });
    }
}