import { Request, Response, NextFunction } from "express";
import { borrowBookService, returnBookService, extendBorrowingService } from "../services/borrowService";
import { validateRequest } from "../../../middlewares/validateRequest";
import { extendSchema } from "../validators/bookValidators";

/**
 * @swagger
 * components:
 *   schemas:
 *     BorrowRecord:
 *       type: object
 *       properties:
 *         userId:
 *           type: string
 *         bookId:
 *           type: string
 *         borrowDate:
 *           type: string
 *           format: date
 *         dueDate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *           enum: [borrowed, returned, overdue]
 */

/**
 * @swagger
 * /books/extend/{borrowId}:
 *   put:
 *     summary: Extend borrowing period
 *     tags: [Books]
 *     parameters:
 *       - name: borrowId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               reason:
 *                 type: string
 *               extensionDays:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 14
 *     responses:
 *       200:
 *         description: Borrowing period extended successfully
 *       400:
 *         description: Invalid extension request
 *       404:
 *         description: Borrow record not found
 */

// No need to pass tagId in URL since we're scanning it
export const borrowBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    const result = await borrowBookService(userId);
    res.status(200).json(result);
  } catch (error: any) {
    if (error.message === "RFID read timeout") {
      return res.status(408).json({ message: "RFID read timeout" });
    }
    if (error.message === "No RFID tag detected") {
      return res.status(400).json({ message: "Please scan a book" });
    }
    next(error);
  }
};

// No need to pass tagId in URL since we're scanning it
export const returnBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await returnBookService();
    res.status(200).json(result);
  } catch (error: any) {
    if (error.message === "RFID read timeout") {
      return res.status(408).json({ message: "RFID read timeout" });
    }
    if (error.message === "No RFID tag detected") {
      return res.status(400).json({ message: "Please scan a book" });
    }
    next(error);
  }
};

export const extendBorrowing = [
  validateRequest(extendSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { borrowId } = req.params;
      const { reason, extensionDays } = req.body;
      const result = await extendBorrowingService(borrowId, extensionDays);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
];
