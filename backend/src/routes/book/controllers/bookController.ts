import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../../../middlewares/validateRequest";
import { addBookSchema, updateBookSchema } from "../validators/bookValidators";
import {
  addBook,
  updateBook,
  deleteBook,
  searchBooks,
  getNewArrivals,
  getBookByISBN,
} from "../services/bookService";
import Genres from "../../../models/genre.model";

/**
 * @swagger
 * /books/add:
 *   post:
 *     summary: Add a new book
 *     tags: [Books]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Book created successfully
 *       400:
 *         description: Invalid input
 */

export const createBook = [
  validateRequest(addBookSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await addBook(req.body);
      await Genres.findByIdAndUpdate(
        req.body.genre,
        { $push: { books: result.book._id } },
        { new: true }
      );

      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  },
];

/**
 * @swagger
 * /books/update/{isbn}:
 *   put:
 *     summary: Update a book
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: isbn
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       200:
 *         description: Book updated successfully
 *       404:
 *         description: Book not found
 */

export const updateBookById = [
  validateRequest(updateBookSchema),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { isbn } = req.params;
      const result = await updateBook(isbn, req.body);
      res.status(200).json(result);
    } catch (error: any) {
      if (error.message === "Invalid genre ID format") {
        res.status(400).json({ message: error.message });
      } else {
        next(error);
      }
    }
  },
];

/**
 * @swagger
 * /books/delete/{isbn}:
 *   delete:
 *     summary: Delete a book
 *     tags: [Books]
 *     parameters:
 *       - name: isbn
 *         in: path
 *         required: true
 *         description: ISBN of the book to delete
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Book deleted successfully
 *       404:
 *         description: Book not found
 */

export const deleteBookById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { isbn } = req.params;
    await deleteBook(isbn);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /books/search/{query}:
 *   get:
 *     summary: Search for books
 *     tags: [Books]
 *     parameters:
 *       - name: query
 *         in: path
 *         required: true
 *         description: Search query string
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of matching books
 */

export const searchBooksByQuery = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { query } = req.params;

    if (typeof query !== "string") {
      return res.status(400).json({ message: "Invalid query parameter" });
    }
    const books = await searchBooks(query);
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /books/fetch/new-arrivals:
 *   get:
 *     summary: Get new arrivals
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: List of recently added books
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 */

export const getNewArrivalBooks = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const books = await getNewArrivals();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

export const getBookByISBNController = async (req: Request, res: Response) => {
  try {
    const { isbn } = req.params;
    const book = await getBookByISBN(isbn);
    res.json(book);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};
