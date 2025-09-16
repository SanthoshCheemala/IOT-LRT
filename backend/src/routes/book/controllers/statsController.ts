import { Request, Response, NextFunction } from "express";
import {
  getLibraryStats,
  getOverdueBooks,
  getPopularBooks,
  getUserHistory,
  getRecommendations,
} from "../services/statsService";

/**
 * @swagger
 * components:
 *   schemas:
 *     LibraryStats:
 *       type: object
 *       properties:
 *         totalBooks:
 *           type: number
 *         availableBooks:
 *           type: number
 *         borrowedBooks:
 *           type: number
 *         overdueBooks:
 *           type: number
 *         utilization:
 *           type: string
 */

/**
 * @swagger
 * /books/stats:
 *   get:
 *     summary: Get library statistics
 *     tags: [Statistics]
 *     responses:
 *       200:
 *         description: Library statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LibraryStats'
 */

/**
 * @swagger
 * /books/overdue:
 *   get:
 *     summary: Get all overdue books
 *     tags: [Statistics]
 *     responses:
 *       200:
 *         description: List of overdue books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/BorrowRecord'
 */

/**
 * @swagger
 * /books/popular:
 *   get:
 *     summary: Get most popular books
 *     tags: [Statistics]
 *     responses:
 *       200:
 *         description: List of most borrowed books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 */

/**
 * @swagger
 * /books/user/{userId}/history:
 *   get:
 *     summary: Get user's borrowing history
 *     tags: [Statistics]
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User's borrowing history
 */

/**
 * @swagger
 * /books/recommendations/{userId}:
 *   get:
 *     summary: Get book recommendations for user
 *     tags: [Statistics]
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of recommended books
 */

export const getStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const stats = await getLibraryStats();
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

export const getOverdue = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const overdueBooks = await getOverdueBooks();
    res.status(200).json(overdueBooks);
  } catch (error) {
    next(error);
  }
};

export const getPopular = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const popularBooks = await getPopularBooks();
    res.status(200).json(popularBooks);
  } catch (error) {
    next(error);
  }
};

export const getBorrowHistory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = req.params;
    const history = await getUserHistory(userId);
    res.status(200).json(history);
  } catch (error) {
    next(error);
  }
};

export const getBookRecommendations = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = req.params;
    const recommendations = await getRecommendations(userId);
    res.status(200).json(recommendations);
  } catch (error) {
    next(error);
  }
};
