// import { NextFunction, Request, Response, Router } from "express";
// import { z } from "zod";
// import { isAuthenticated } from "../middlewares/auth.middleware";
// import CatchAsyncError from "../middlewares/catchAsyncError";
// import { validateRequest } from "../middlewares/validateRequest";
// import Books, { IBook } from "../models/book.model";
// import Genres from "../models/genre.model";
// import ErrorHandler from "../utils/ErrorHandler";
// import generateUuid from "../utils/generateUuid";

// /**
//  * @swagger
//  * /books/add:
//  *   post:
//  *     summary: Add a new book
//  *     tags: [Books]
//  *     description: Admin can add a new book to the library.
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - title
//  *               - author
//  *               - genre
//  *               - isbn
//  *             properties:
//  *               title:
//  *                 type: string
//  *               author:
//  *                 type: string
//  *               genre:
//  *                 type: string
//  *               publishedDate:
//  *                 type: string
//  *                 format: date
//  *               description:
//  *                 type: string
//  *               available:
//  *                 type: boolean
//  *               copies:
//  *                 type: number
//  *               tags:
//  *                 type: array
//  *                 items:
//  *                   type: string
//  *               imageUrl:
//  *                 type: string
//  *               rating:
//  *                 type: number
//  *               location:
//  *                 type: string
//  *     responses:
//  *       201:
//  *         description: Book added successfully
//  *       400:
//  *         description: Bad request, invalid data
//  */ const addBookSchema = z.object({
//   title: z.string().min(1, { message: "Title is required" }),
//   author: z.string().min(1, { message: "Author is required" }),
//   genre: z.string().min(1, { message: "Genre is required" }),
//   publishedDate: z
//     .string()
//     .transform((dateStr) => new Date(dateStr))
//     .optional(),
//   description: z.string().optional(),
//   available: z.boolean().optional(),
//   copies: z.number().optional(),
//   tags: z.array(z.string()).optional(),
//   imageUrl: z.string().optional(),
//   rating: z.number().optional(),
//   location: z.string().optional(),
// });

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
// const addBookSchema = z.object({
//     title: z.string().min(1, { message: "Title is required" }),
//     author: z.string().min(1, { message: "Author is required" }),
//     genre: z.string().min(1, { message: "Genre is required" }),
//     publishedDate: z.string().transform((dateStr) => new Date(dateStr)).optional(),
//     description: z.string().optional(),
//     available: z.boolean().optional(),
//     copies: z.number().optional(),
//     tags: z.array(z.string()).optional(),
//     imageUrl: z.string().optional(),
//     rating: z.number().optional(),
//     location: z.string().optional(),
// });
// router.post(
//     "/add",
//     validateRequest(addBookSchema),
//     isAuthenticated,
//     CatchAsyncError(async (req: Request, res: Response) => {
//         const { title, author, genre, publishedDate, description, available, copies, tags, imageUrl, rating, location } = req.body;

//         const newBook = new Books({
//             title,
//             author,
//             genre,
//             isbn: generateUuid(),
//             publishedDate,
//             description,
//             available,
//             copies,
//             tags,
//             imageUrl,
//             rating,
//             location,
//         }) as IBook;

//         await Genres.findByIdAndUpdate(
//             genre,
//             { $push: { books: newBook._id } },
//             { new: true }
//         );

//         await newBook.save();
//         res.status(201).json({ message: "Book added successfully", book: newBook });
//     })
// );

/**
 * @swagger
 * /books/fetch/new-arrivals:
 *   get:
 *     summary: Get new arrivals
 *     tags: [Books]
 *     description: Retrieve a list of recently added books.
 *     responses:
 *       200:
 *         description: List of new arrivals
 */
// router.get(
//     "/fetch/new-arrivals",
//     isAuthenticated,
//     CatchAsyncError(async (req: any, res: Response) => {
//         const books = await Books.find()
//             .sort({ createdAt: -1 })
//             .limit(5);
//         res.status(200).json(books);
//     })
// );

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
// router.get(
//     "/:isbn",
//     isAuthenticated,
//     CatchAsyncError(async (req: any, res: Response, next: NextFunction) => {
//         const { isbn } = req.params;
//         const book = await Books.findOne({ isbn });
//         if (!book) {
//             return next(new ErrorHandler(404, "Book not found"));
//         }
//         res.status(200).json(book);
//     })
// );

/**
 * @swagger
 * /books/update/{isbn}:
 *   put:
 *     summary: Update a book
 *     tags: [Books]
 *     description: Update details of a specific book by ISBN.
 *     parameters:
 *       - name: isbn
 *         in: path
 *         required: true
 *         description: ISBN of the book to update
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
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
 *       200:
 *         description: Book updated successfully
 *       404:
 *         description: Book not found
 */
// const updateBookSchema = z.object({
//     title: z.string().optional(),
//     author: z.string().optional(),
//     genre: z.string().optional(),
//     publishedDate: z.date().optional(),
//     description: z.string().optional(),
//     available: z.boolean().optional(),
//     copies: z.number().optional(),
//     tags: z.array(z.string()).optional(),
//     imageUrl: z.string().optional(),
//     rating: z.number().optional(),
//     location: z.string().optional(),
// });
// router.put(
//     "/update/:isbn",
//     validateRequest(updateBookSchema),
//     isAuthenticated,
//     CatchAsyncError(async (req: any, res: Response, next: NextFunction) => {
//         const { isbn } = req.params;
//         const updates = req.body;

//         const book = await Books.findOneAndUpdate({ isbn }, updates, { new: true });
//         if (!book) {
//             return next(new ErrorHandler(404, "Book not found"));
//         }
//         res.status(200).json({ message: "Book updated successfully", book });
//     })
// );

/**
 * @swagger
 * /books/delete/{isbn}:
 *   delete:
 *     summary: Delete a book
 *     tags: [Books]
 *     description: Remove a book from the library by ISBN.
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
// router.delete(
//     "/delete/:isbn",
//     isAuthenticated,
//     CatchAsyncError(async (req: any, res: Response, next: NextFunction) => {
//         const { isbn } = req.params;

//         const deletedBook = await Books.findOneAndDelete({ isbn });
//         if (!deletedBook) {
//             return next(new ErrorHandler(404, "Book not found"));
//         }
//         res.status(204).send();
//     })
// );

/**
 * @swagger
 * /books/search/{query}:
 *   get:
 *     summary: Search for books
 *     tags: [Books]
 *     description: Search for books by title, author, or ISBN.
 *     parameters:
 *       - name: query
 *         in: path
 *         required: true
 *         description: Search query
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of matching books
 */
// router.get(
//     "/search/:query",
//     isAuthenticated,
//     CatchAsyncError(async (req: any, res: Response) => {
//         const { query } = req.params;
//         const books = await Books.find({
//             $or: [
//                 { title: { $regex: query, $options: "i" } },
//                 { author: { $regex: query, $options: "i" } },
//                 { isbn: { $regex: query, $options: "i" } },
//             ],
//         });
//         res.status(200).json(books);
//     })
// );

//   try {
//     const tag: RFIDTag = await readRFIDTag();

//     if (!tag.data) {
//       return res.status(400).json({ message: "No data read from RFID tag" });
//     }

//     const book = await Books.findOneAndUpdate(
//       { isbn },
//       { tagId: tag.data },
//       { new: true }
//     );

//     if (!book) {
//       return res.status(404).json({ message: "Book not found" });
//     }

//     return res.status(200).json({
//       message: "RFID tag linked successfully",
//       book,
//       rfidTag: tag,
//     });
//   } catch (error) {
//     if (error instanceof Error && error.message === "RFID read timeout") {
//       return res.status(408).json({ message: "RFID read timeout" });
//     }
//     return next(error);
//   }
// }) as RequestHandler);

// router.post(
//   "/borrow/:tagId",
//   async (req: Request, res: Response, next: NextFunction) => {
//     const { tagId } = req.params;

//     try {
//       // Read the RFID tag
//       const tag: RFIDTag = await readRFIDTag();

//       // Validate the RFID tag
//       if (tag.data !== tagId) {
//         return res.status(400).json({ message: "Invalid RFID tag" });
//       }

//       // Find the book by tagId
//       const book = await Books.findOne({ tagId });

//       if (!book) {
//         return res.status(404).json({ message: "Book not found" });
//       }

//       if (!book.copies || book.copies < 1) {
//         return res.status(400).json({ message: "Book not available" });
//       }

//       // Update the book's copies and availability
//       book.copies -= 1;
//       book.available = book.copies > 0;
//       book.borrowedCount += 1;

//       await book.save();

//       res.status(200).json({ message: "Book borrowed successfully", book });
//     } catch (error: any) {
//       next(error);
//     }
//   }
// );

// router.post(
//   "/return/:tagId",
//   async (req: Request, res: Response, next: NextFunction) => {
//     const { tagId } = req.params;

//     try {
//       // Read the RFID tag
//       const tag: RFIDTag = await readRFIDTag();

//       // Validate the RFID tag
//       if (tag.data !== tagId) {
//         return res.status(400).json({ message: "Invalid RFID tag" });
//       }

//       // Find the book by tagId
//       const book = await Books.findOne({ tagId });

//       if (!book) {
//         return res.status(404).json({ message: "Book not found" });
//       }

//       // Update the book's copies and availability
//       book.copies = (book.copies ?? 0) + 1;
//       book.available = true;
//       // Optional: Update other fields like dueDate, status, etc.

//       await book.save();

//       res.status(200).json({ message: "Book returned successfully", book });
//     } catch (error: any) {
//       next(error);
//     }
//   }
// );

// //Get Book details using rfid tag
// router.get("/getbook", (async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const tag: RFIDTag = await readRFIDTag();
//     console.log("RFID tag data:", tag.data);

//     if (!tag.data) {
//       res.status(404).json({ message: "No RFID tag detected" });
//     }

//     const book = await Books.findOne({ tagId: tag.data });

//     if (!book) {
//       res.status(404).json({ message: "Book not found" });
//     }

//     res.status(200).json(book);
//   } catch (error) {
//     return next(error);
//   }
// }) as RequestHandler);

// router.post(
//   "/borrow/:userId",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { userId } = req.params;
//       const tag: RFIDTag = await readRFIDTag();

//       if (!tag.data) {
//         return res.status(400).json({ message: "No RFID tag detected" });
//       }

//       const book = await Books.findOne({ tagId: tag.data });
//       if (!book) {
//         return res.status(404).json({ message: "Book not found" });
//       }

//       if (!book.available) {
//         return res.status(400).json({ message: "Book is not available" });
//       }

//       const user = await User.findById(userId);
//       if (!user) {
//         return res.status(404).json({ message: "User not found" });
//       }

//       const dueDate = new Date();
//       dueDate.setDate(dueDate.getDate() + 14);

//       const borrowRecord = new BorrowRecord({
//         userId: user._id, // MongoDB will handle the conversion
//         bookId: book._id, // MongoDB will handle the conversion
//         dueDate,
//         status: "borrowed" as const,
//         borrowDate: new Date(),
//       });

//       await borrowRecord.save();

//       book.available = false;
//       await book.save();

//       // Update user's borrowed books with proper type assertion
//       const borrowedBooks = user.borrowedBooks || [];
//       user.borrowedBooks = [...borrowedBooks, borrowRecord._id];
//       await user.save();

//       await sendDueDateReminder(user.email, book.title, dueDate);

//       res.status(200).json({
//         message: "Book borrowed successfully",
//         borrowRecord,
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// router.post(
//   "/return",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const tag: RFIDTag = await readRFIDTag();

//       if (!tag.data) {
//         return res.status(400).json({ message: "No RFID tag detected" });
//       }

//       const book = await Books.findOne({ tagId: tag.data });
//       if (!book) {
//         return res.status(404).json({ message: "Book not found" });
//       }

//       const borrowRecord = await BorrowRecord.findOne({
//         bookId: book._id,
//         status: "borrowed",
//       }).populate<{ userId: IUser }>("userId");

//       if (!borrowRecord) {
//         return res
//           .status(404)
//           .json({ message: "No active borrow record found" });
//       }

//       const user = borrowRecord.userId;
//       if (!user) {
//         return res.status(404).json({ message: "User not found" });
//       }

//       let fineAmount = 0;
//       if (borrowRecord.dueDate && new Date() > borrowRecord.dueDate) {
//         const daysOverdue = Math.ceil(
//           (new Date().getTime() - borrowRecord.dueDate.getTime()) /
//             (1000 * 3600 * 24)
//         );
//         fineAmount = daysOverdue * 1;
//       }

//       borrowRecord.status = "returned" as const;
//       borrowRecord.returnDate = new Date();
//       borrowRecord.fineAmount = fineAmount;
//       await borrowRecord.save();

//       book.available = true;
//       await book.save();

//       // Fixed type error with proper type checking
//       if (Array.isArray(user.borrowedBooks)) {
//         user.borrowedBooks = user.borrowedBooks.filter(
//           (id: Types.ObjectId) => id.toString() !== borrowRecord._id.toString()
//         );
//         await user.save();
//       }

//       res.status(200).json({
//         message: "Book returned successfully",
//         fineAmount,
//         borrowRecord,
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/overdue:
//  *   get:
//  *     summary: Get all overdue books
//  *     tags: [Books]
//  */
// router.get(
//   "/overdue",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const overdueRecords = await BorrowRecord.find({
//         status: "borrowed",
//         dueDate: { $lt: new Date() },
//       })
//         .populate("bookId")
//         .populate("userId");

//       return res.status(200).json(overdueRecords);
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/stats:
//  *   get:
//  *     summary: Get library statistics
//  *     tags: [Books]
//  */
// router.get(
//   "/stats",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const totalBooks = await Books.countDocuments();
//       const availableBooks = await Books.countDocuments({ available: true });
//       const borrowedBooks = await BorrowRecord.countDocuments({
//         status: "borrowed",
//       });
//       const overdueBooks = await BorrowRecord.countDocuments({
//         status: "borrowed",
//         dueDate: { $lt: new Date() },
//       });

//       return res.status(200).json({
//         totalBooks,
//         availableBooks,
//         borrowedBooks,
//         overdueBooks,
//       });
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/popular:
//  *   get:
//  *     summary: Get most popular books
//  *     tags: [Books]
//  */
// router.get(
//   "/popular",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const popularBooks = await Books.find()
//         .sort({ borrowedCount: -1, rating: -1 })
//         .limit(10);

//       return res.status(200).json(popularBooks);
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/user/{userId}/history:
//  *   get:
//  *     summary: Get user's borrowing history
//  *     tags: [Books]
//  */
// router.get(
//   "/user/:userId/history",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { userId } = req.params;
//       const borrowHistory = await BorrowRecord.find({ userId })
//         .populate("bookId")
//         .sort({ borrowDate: -1 });

//       return res.status(200).json(borrowHistory);
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/extend/{borrowId}:
//  *   put:
//  *     summary: Extend book due date
//  *     tags: [Books]
//  */
// const extendSchema = z.object({
//   reason: z.string().optional(),
//   extensionDays: z.number().min(1).max(14),
// });

// router.put(
//   "/extend/:borrowId",
//   validateRequest(extendSchema),
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { borrowId } = req.params;
//       const { reason, extensionDays } = req.body;

//       const borrowRecord = await BorrowRecord.findById(borrowId)
//         .populate("bookId")
//         .populate("userId");

//       if (!borrowRecord) {
//         return res.status(404).json({ message: "Borrow record not found" });
//       }

//       // Check if book is already returned or overdue
//       if (borrowRecord.status !== "borrowed") {
//         return res.status(400).json({
//           message: `Cannot extend due date. Book status is ${borrowRecord.status}`,
//         });
//       }

//       // Check extension limit (max 2 times)
//       if ((borrowRecord.extensionCount || 0) >= 2) {
//         return res.status(400).json({
//           message: "Maximum extension limit reached",
//         });
//       }

//       // Calculate new due date
//       const newDueDate = new Date(borrowRecord.dueDate);
//       newDueDate.setDate(newDueDate.getDate() + extensionDays);

//       // Update borrow record
//       borrowRecord.dueDate = newDueDate;
//       borrowRecord.extensionCount = (borrowRecord.extensionCount || 0) + 1;
//       await borrowRecord.save();

//       // Send email notification
//       const book = borrowRecord.bookId as any;
//       const user = borrowRecord.userId as any;
//       await sendDueDateReminder(user.email, book.title, newDueDate);

//       return res.status(200).json({
//         message: "Due date extended successfully",
//         newDueDate,
//         extensionsRemaining: 2 - borrowRecord.extensionCount,
//         borrowRecord,
//       });
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/reserve/{bookId}:
//  *   post:
//  *     summary: Reserve a book
//  *     tags: [Books]
//  */
// router.post(
//   "/reserve/:bookId",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { bookId } = req.params;
//       const { userId } = req.body;

//       const book = await Books.findById(bookId);
//       if (!book) {
//         return res.status(404).json({ message: "Book not found" });
//       }

//       if (book.status === "reserved") {
//         return res.status(400).json({ message: "Book is already reserved" });
//       }

//       book.status = "reserved";
//       await book.save();

//       // Create a reservation record
//       const reservation = new BorrowRecord({
//         userId,
//         bookId: book._id,
//         status: "reserved",
//         dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours reservation
//       });
//       await reservation.save();

//       return res.status(200).json({
//         message: "Book reserved successfully",
//         reservation,
//       });
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/{bookId}/review:
//  *   post:
//  *     summary: Add a book review
//  *     tags: [Books]
//  */
// router.post(
//   "/:bookId/review",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { bookId } = req.params;
//       const { userId, rating, review } = req.body;

//       const book = await Books.findById(bookId);
//       if (!book) {
//         return res.status(404).json({ message: "Book not found" });
//       }

//       // Add review
//       book.reviews = [...(book.reviews || []), review];

//       // Update rating
//       const newRating = rating;
//       const oldRating = book.rating || 0;
//       const reviewCount = book.reviews?.length || 1;
//       book.rating = (oldRating * (reviewCount - 1) + newRating) / reviewCount;

//       await book.save();

//       return res.status(200).json({
//         message: "Review added successfully",
//         book,
//       });
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// /**
//  * @swagger
//  * /books/recommendations/{userId}:
//  *   get:
//  *     summary: Get book recommendations
//  *     tags: [Books]
//  */
// router.get(
//   "/recommendations/:userId",
//   async (req: Request, res: Response, next: NextFunction) => {
//     try {
//       const { userId } = req.params;

//       // Get user's borrowing history
//       const userHistory = await BorrowRecord.find({ userId }).populate(
//         "bookId"
//       );
//       const genres = userHistory.map((record) => (record.bookId as any).genre);

//       // Find books in user's preferred genres
//       const recommendations = await Books.find({
//         genre: { $in: genres },
//         available: true,
//         _id: { $nin: userHistory.map((record) => record.bookId) },
//       }).limit(5);

//       return res.status(200).json(recommendations);
//     } catch (error) {
//       return next(error);
//     }
//   }
// );

// export default router;
