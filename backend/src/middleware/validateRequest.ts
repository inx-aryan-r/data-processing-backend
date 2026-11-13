import { Request, Response, NextFunction } from "express";
import { z } from "zod";

const validateRequest = (
    schema: z.ZodType,
    source: "body" | "query" = "query"
) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const data = source === "body" ? req.body : req.query;

        const result = schema.safeParse(data);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors: result.error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            });
        }

        if (source === "body") {
            req.body = result.data;
        }

        next();
    };
};

export default validateRequest;
