import mongoose from 'mongoose';
import Books, { IBook } from "../../../models/book.model";
import generateUuid from "../../../utils/generateUuid";
import Genre from "../../../models/genre.model"; // Add this import

interface IBookReview {
  userId: string;
  rating: number;
  review: string;
  createdAt: Date;
}

export const addBook = async (bookData: any) => {
  const newBook = new Books({
    ...bookData,
    genre: new mongoose.Types.ObjectId(bookData.genre),
    isbn: generateUuid(),
    available: true,
    borrowedCount: 0,
  }) as IBook;

  await newBook.save();
  return {
    message: "Book added successfully",
    book: newBook,
  };
};

export const updateBook = async (isbn: string, updates: Partial<IBook>) => {
  if (updates.genre && typeof updates.genre === 'string') {
    try {
      updates.genre = new mongoose.Types.ObjectId(updates.genre);
    } catch (error) {
      throw new Error("Invalid genre ID format");
    }
  }

  const book = await Books.findOneAndUpdate(
    { isbn },
    { ...updates },
    { new: true }
  );

  if (!book) {
    throw new Error("Book not found");
  }

  return {
    message: "Book updated successfully",
    book,
  };
};

export const deleteBook = async (isbn: string) => {
  const book = await Books.findOneAndDelete({ isbn });
  if (!book) {
    throw new Error("Book not found");
  }
  return true;
};

export const searchBooks = async (query: string) => {
  // First find matching genres
  const matchingGenres = await Genre.find({
    name: { $regex: query, $options: "i" }
  });
  const genreIds = matchingGenres.map(g => g._id);

  // Then search books with genre ids and other fields
  const books = await Books.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { author: { $regex: query, $options: "i" } },
      { isbn: { $regex: query, $options: "i" } },
      { genre: { $in: genreIds } }
    ],
  }).populate('genre');

  return books;
};

export const getNewArrivals = async () => {
  const books = await Books.find().sort({ createdAt: -1 }).limit(5);
  return books;
};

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
export const getBookByISBN = async (isbn: string) => {
  const book = await Books.findOne({ isbn });
  if (!book) {
    throw new Error("Book not found");
  }
  return book;
};

export const getBookByTagId = async (tagId: string) => {
  const book = await Books.findOne({ tagId });
  if (!book) {
    throw new Error("Book not found");
  }
  return book;
};

export const updateBookAvailability = async (
  bookId: string,
  isAvailable: boolean
) => {
  const book = await Books.findByIdAndUpdate(
    bookId,
    {
      available: isAvailable,
      $inc: { borrowedCount: isAvailable ? -1 : 1 },
    },
    { new: true }
  );

  if (!book) {
    throw new Error("Book not found");
  }

  return book;
};

// export const addBookReview = async (bookId: string, userId: string, rating: number, review: string) => {
//   const book = await Books.findById(bookId);
//   if (!book) {
//     throw new Error("Book not found");
//   }

//   const newReview: IBookReview = {
//     userId,
//     rating,
//     review,
//     createdAt: new Date(),
//   };

//   if (!book.reviews) {
//     book.reviews = [];

//   }

//   const reviews = book.reviews as IBookReview[];
//   reviews.push(newReview);
//   book.rating = reviews.reduce((acc, rev) => acc + rev.rating, 0) / reviews.length;
//   await book.save();
//   return book;
// };
