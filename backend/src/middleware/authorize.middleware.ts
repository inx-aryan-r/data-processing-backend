import { Request, Response, NextFunction } from "express";

export const authorize = (...allowedRoles: String[]) => (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        if(!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication Required"
            })
        }

        if(!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You don't have permission to access this route"
            })
        }

        next()
    }   
    catch(error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}