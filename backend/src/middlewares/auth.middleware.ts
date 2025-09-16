import type { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import User from "../models/user.model";
import ErrorHandler from "../utils/ErrorHandler";
import CatchAsyncError from "./catchAsyncError";
interface DecodedToken {
	id: string;
	role: string;
}

export const isAuthenticated = CatchAsyncError(async (req: any, res: Response, next: NextFunction) => {
	const access_token = req.cookies.authToken;
	if (!access_token) {
		return next(new ErrorHandler(400, "Please login to access this resource"));
	}

	let decoded: DecodedToken | JwtPayload | string;
	try {
		decoded = jwt.verify(access_token, process.env.JWT_SECRET as string);
	} catch (error) {
		return next(new ErrorHandler(400, "Access token is not valid!"));
	}

	if (typeof decoded === "string") {
		return next(new ErrorHandler(400, "Access token is not valid!"));
	}

	req.user = decoded as DecodedToken;
	next();
});

export const checkRole = (roles: string[]) => {
	return async (req: Request, res: Response, next: NextFunction) => {
		const access_token = req.cookies.access_token;
		if (access_token) {
			try {
				// Assuming jwt.verify returns a decoded token with userId
				const decoded = jwt.verify(access_token, process.env.ACCESS_TOKEN as string) as { id: string };
				// Fetch the user by userId
				const user = await User.findOne({ userId: decoded.id }).select("role");

				// Check if user exists and if the role is in the allowed roles
				if (user && roles.includes(user.role)) {
					next();
				} else {
					return next(new ErrorHandler(403, "Forbidden"));
				}
			} catch (error) {
				return next(new ErrorHandler(403, "Not Authorized"));
			}
		} else {
			return next(new ErrorHandler(403, "Please Login to access this resource"));
		}
	};
};

export const authorizeRoles = (...roles: string[]) => {
	return (req: any, res: Response, next: NextFunction) => {
		if (!roles.includes(req.user?.role || "")) {
			return next(new ErrorHandler(403, "You are not authorized to access this resource"));
		}
		next();
	};
};