import { Request, Response, Router, NextFunction } from "express";
import { z } from "zod";
import { isAuthenticated } from "../middlewares/auth.middleware";
import CatchAsyncError from "../middlewares/catchAsyncError"; // Import the async error handling middleware
import { validateRequest } from "../middlewares/validateRequest";
import Genres from "../models/genre.model";
import ErrorHandler from "../utils/ErrorHandler"; // Import the custom error handler

const router = Router();

/**
 * @swagger
 * /genres/add:
 *   post:
 *     summary: Add a new genre
 *     tags: [Genres]
 *     description: Admin can add a new genre to the library.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 items:
 *                   type: string
 *                   description: ObjectId of books in this genre
 *     responses:
 *       201:
 *         description: Genre added successfully
 *       400:
 *         description: Bad request, invalid data
 */
const addGenreSchema = z.object({
    name: z.string().min(1, { message: "Name is required" }),
});
router.post(
    "/add",
    isAuthenticated,
    validateRequest(addGenreSchema),
    CatchAsyncError(async (req: Request, res: Response) => {
        const { name } = req.body;
        const newGenre = new Genres({ name });
        await newGenre.save();
        res.status(201).json({ message: "Genre added successfully", genre: newGenre });
    })
);

/**
 * @swagger
 * /genres/list:
 *   get:
 *     summary: Get all genres
 *     tags: [Genres]
 *     description: Retrieve a list of all genres.
 *     responses:
 *       200:
 *         description: List of all genres
 */
router.get(
    "/list",
    isAuthenticated,
    CatchAsyncError(async (req: Request, res: Response) => {
        const genres = await Genres.find();
        res.status(200).json(genres);
    })
);


/**
 * @swagger
 * /genres/delete/{isbn}:
 *   delete:
 *     summary: Delete a genre
 *     tags: [Genres]
 *     description: Remove a genre from the library by ISBN.
 *     parameters:
 *       - name: isbn
 *         in: path
 *         required: true
 *         description: ISBN of the genre to delete
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Genre deleted successfully
 *       404:
 *         description: Genre not found
 */
router.delete(
    "/delete/:isbn",
    isAuthenticated,
    CatchAsyncError(async (req: Request, res: Response, next:NextFunction) => {
        const { isbn } = req.params;

        const deletedGenre = await Genres.findByIdAndDelete(isbn);
        if (!deletedGenre) {
            return next(new ErrorHandler(404, "Genre not found"));
        }
        res.status(204).send();
    })
);

/**
 * @swagger
 * /genres/{genreId}/books:
 *   get:
 *     summary: Retrieve all books for a specific genre
 *     description: Fetches a list of books associated with the specified genre ID.
 *     tags:
 *       - Genres
 *     parameters:
 *       - in: path
 *         name: genreId
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique identifier for the genre
 *     responses:
 *       200:
 *         description: A list of books for the specified genre
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                     description: The unique identifier for the book
 *                   isbn:
 *                     type: string
 *                     description: ISBN of the book
 *                   title:
 *                     type: string
 *                     description: Title of the book
 *                   author:
 *                     type: string
 *                     description: Author of the book
 *                   available:
 *                     type: boolean
 *                     description: Availability status of the book
 *                   publishedDate:
 *                     type: string
 *                     format: date
 *                     description: Published date of the book
 *                   genre:
 *                     type: string
 *                     description: Genre ID of the book
 *       404:
 *         description: Genre not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Genre not found
 *       500:
 *         description: Internal server error
 */
router.get(
    "/:genreId/books",
    isAuthenticated,
    CatchAsyncError(async (req: Request, res: Response, next:NextFunction) => {
        const { genreId } = req.params;
        const genre = await Genres.findById(genreId).populate("books");
        if (!genre) {
            return next(new ErrorHandler(404, "Genre not found"));
        }
        res.json(genre.books);
    })
);

export default router;
