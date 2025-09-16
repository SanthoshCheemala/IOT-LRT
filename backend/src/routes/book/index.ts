import { Router } from "express";
import { linkRFIDToBook, getBookByRFID } from "./controllers/rfidController";
import {
  borrowBook,
  returnBook,
  extendBorrowing,
} from "./controllers/borrowController";
import {
  createBook,
  updateBookById,
  deleteBookById,
  searchBooksByQuery,
  getNewArrivalBooks,
  getBookByISBNController,
} from "./controllers/bookController";
import {
  getStats,
  getOverdue,
  getPopular,
  getBorrowHistory,
  getBookRecommendations,
} from "./controllers/statsController";
import { getBookByISBN } from "./services/bookService";

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Book management and operations
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       required:
 *         - title
 *         - author
 *         - genre
 *         - isbn
 *       properties:
 *         title:
 *           type: string
 *         author:
 *           type: string
 *         genre:
 *           type: string
 *         isbn:
 *           type: string
 *         publishedDate:
 *           type: string
 *           format: date
 *         description:
 *           type: string
 *         available:
 *           type: boolean
 *         tagId:
 *           type: string
 *         rating:
 *           type: number
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       properties:
 *         isbn:
 *           type: string
 *         title:
 *           type: string
 *         author:
 *           type: string
 *         genre:
 *           type: string
 *         copies:
 *           type: number
 *         available:
 *           type: boolean
 *         borrowedCount:
 *           type: number
 *         description:
 *           type: string
 */

const router = Router();

// Stats routes - Move these before other routes
router.get("/stats", getStats);
router.get("/overdue", getOverdue);
router.get("/popular", getPopular);
router.get("/user/:userId/history", getBorrowHistory);
router.get("/recommendations/:userId", getBookRecommendations);

// RFID routes
/**
 * @swagger
 * /books/link/{isbn}:        # Changed from /books/link/{isbn}
 *   put:
 *     summary: Link RFID tag to book
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: isbn
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: RFID tag linked successfully
 *       404:
 *         description: Book not found
 *       408:
 *         description: RFID read timeout
 */
router.put("/link/:isbn", linkRFIDToBook);

/**
 * @swagger
 * /books/getbook:
 *   get:
 *     summary: Get book details by scanning RFID
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: Book details retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Book'
 *       404:
 *         description: Book not found or no RFID detected
 */
router.get("/getbook", getBookByRFID);

// Book CRUD routes
/**
 * @swagger
 * /books/add:
 *   post:
 *     summary: Add a new book
 *     tags: [Books]
 *     description: Admin can add a new book to the library.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - genre
 *               - isbn
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               genre:
 *                 type: string
 *               publishedDate:
 *                 type: string
 *                 format: date
 *               description:
 *                 type: string
 *               available:
 *                 type: boolean
 *               copies:
 *                 type: number
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *               imageUrl:
 *                 type: string
 *               rating:
 *                 type: number
 *               location:
 *                 type: string
 *     responses:
 *       201:
 *         description: Book added successfully
 *       400:
 *         description: Bad request, invalid data
 */
router.post("/add", createBook);

/**
 * @swagger
 * /books/update/{isbn}:
 *   put:
 *     summary: Update a book by ISBN
 *     tags: [Books]
 *     parameters:
 *       - name: isbn
 *         in: path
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
 */
router.put("/update/:isbn", updateBookById);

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
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book deleted successfully
 */
router.delete("/delete/:isbn", deleteBookById);

/**
 * @swagger
 * /books/search/{query}:
 *   get:
 *     summary: Search books
 *     tags: [Books]
 *     parameters:
 *       - name: query
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of books matching the query
 */
router.get("/search/:query", searchBooksByQuery);

router.get("/fetch/new-arrivals", getNewArrivalBooks);

/**
 * @swagger
 * /books/{isbn}:
 *   get:
 *     summary: Get a book by ISBN
 *     tags: [Books]
 *     description: Retrieve details of a specific book by ISBN.
 *     parameters:
 *       - name: isbn
 *         in: path
 *         required: true
 *         description: ISBN of the book
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book details
 *       404:
 *         description: Book not found
 */
router.get("/:isbn", getBookByISBNController);

// Borrow routes
/**
 * @swagger
 * /books/borrow/{userId}:
 *   post:
 *     summary: Borrow a book using RFID
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book borrowed successfully
 *       400:
 *         description: Book not available or invalid request
 *       404:
 *         description: Book or user not found
 */
router.post("/borrow/:userId", borrowBook);

/**
 * @swagger
 * /books/borrow/{userId}:
 *   post:
 *     summary: Borrow a book
 *     tags: [Books]
 *     parameters:
 *       - name: userId
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book borrowed successfully
 */
router.post("/borrow/:userId", borrowBook);

/**
 * @swagger
 * /books/return:
 *   post:
 *     summary: Return a book
 *     tags: [Books]
 *     responses:
 *       200:
 *         description: Book returned successfully
 */
router.post("/return", returnBook);

/**
 * @swagger
 * /books/extend/{borrowId}:
 *   put:
 *     summary: Extend borrowing period for a book
 *     tags: [Books]
 *     parameters:
 *       - name: borrowId
 *         in: path
 *         required: true
 *         description: ID of the borrow record
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Borrowing period extended successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 newDueDate:
 *                   type: string
 *                   format: date-time
 *       400:
 *         description: Cannot extend borrowing period
 *       404:
 *         description: Borrow record not found
 */
router.put("/extend/:borrowId", extendBorrowing);

export default router;
