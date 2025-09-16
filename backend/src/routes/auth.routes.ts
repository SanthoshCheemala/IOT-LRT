import type { NextFunction, Request, Response } from "express";
import { Router } from "express";
import { z } from "zod";
import { isAuthenticated } from "../middlewares/auth.middleware";
import { validateRequest } from "../middlewares/validateRequest";
import User, { IUser } from "../models/user.model";
import generateUuid from "../utils/generateUuid";
import { generateToken } from "../utils/jwt";
import ErrorHandler from "../utils/ErrorHandler";
import CatchAsyncError from "../middlewares/catchAsyncError";

const router = Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     description: Register a new user by providing the required details.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - collegeId
 *               - department
 *               - phoneNumber
 *             properties:
 *               name:
 *                 type: string
 *                 description: Full name of the new user
 *               email:
 *                 type: string
 *                 description: Email of the new user
 *               password:
 *                 type: string
 *                 description: Password for the new user
 *               collegeId:
 *                 type: string
 *                 description: College ID of the new user
 *               department:
 *                 type: string
 *                 description: Department of the new user
 *               phoneNumber:
 *                 type: string
 *                 description: Phone number of the new user
 *               address:
 *                 type: string
 *                 description: (Optional) Address of the new user
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Bad request, invalid data
 */
const registerUserSchema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters long" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
  collegeId: z.string().min(1, { message: "College ID is required" }),
  department: z.string().min(1, { message: "Department is required" }),
  phoneNumber: z.string().min(10, { message: "Phone number must be at least 10 digits" }),
  address: z.string().optional(),
});
router.post(
  "/register",
  validateRequest(registerUserSchema),
  CatchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
    const { name, email, password, collegeId, department, phoneNumber, address } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email }) as IUser;
    if (existingUser) {
      return next(new ErrorHandler(400, "User already exists"));
    }

    // Create new user
    const user = new User({
      userId: generateUuid(),
      name,
      email,
      password: User.prototype.hashPassword(password),
      role: "student", // Default role
      collegeId,
      department,
      phoneNumber,
      address,
    }) as IUser;

    await user.save();
    res.status(201).json({ message: "User registered successfully" });
  })
);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     tags: [Authentication]
 *     description: Authenticate user by providing email and password to receive a JWT token.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 description: Email of the user
 *               password:
 *                 type: string
 *                 description: Password for the user
 *     responses:
 *       200:
 *         description: Login successful, returns JWT token
 *       401:
 *         description: Invalid credentials
 *       500:
 *         description: Internal server error
 */
const loginUserSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
});
router.post(
  "/login",
  validateRequest(loginUserSchema),
  CatchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email }) as IUser;
    if (!user?.comparePassword(password)) {
      return next(new ErrorHandler(401, "Invalid credentials"));
    }

    // Generate token
    const token = generateToken(user.userId);
    res.cookie('authToken', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // Set to true in production
      maxAge: 24 * 60 * 60 * 1000 // Cookie expiration: 1 day
    });

    res.status(200).json({ message: "Login successful", token });
  })
);

/**
 * @swagger
 * /auth/user-info:
 *   get:
 *     summary: Get user information
 *     tags: [Authentication]
 *     description: Retrieve user information by providing a valid JWT token.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User information retrieved successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  "/user-info",
  isAuthenticated,
  CatchAsyncError(async (req: any, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return next(new ErrorHandler(401, "User is not authenticated"));
      }
      res.json({ userId: req.user.id });
    } catch (error) {
      next(error);
    }
  })
);

export default router;
