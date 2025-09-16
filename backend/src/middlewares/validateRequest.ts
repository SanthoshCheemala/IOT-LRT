import { NextFunction, Request, Response } from "express";
import { z } from "zod";

// Middleware for validation
export const validateRequest = (schema: z.ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
	const result = schema.safeParse(req.body);
	if (!result.success) {
		res.status(400).json({ errors: result.error.errors });
	}
	next();
};