import { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError";

const errorMiddleware = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (res.headersSent) {
        return next(err);
    }

    const isOperational = err instanceof AppError;

    const statusCode = isOperational ? err.statusCode : 500;

    const message = isOperational
        ? err.message
        : "Internal Server Error";

    const response: {
        success: boolean;
        message: string;
        details?: unknown;
    } = {
        success: false,
        message,
    };

    if (
        process.env.NODE_ENV !== "production" &&
        isOperational &&
        err.details
    ) {
        response.details = err.details;
    }

    return res.status(statusCode).json(response);
};

export default errorMiddleware;