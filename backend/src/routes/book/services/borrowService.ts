import { readRFIDTag, generateTagId } from "../../../utils/rfidUtils";
import Books from "../../../models/book.model";
import User from "../../../models/user.model";
import BorrowRecord from "../../../models/borrowRecord.model";
import { sendDueDateReminder } from "../../../services/email.service";
import { log } from "node:console";

export const borrowBookService = async (userId: string) => {
  const tag = await readRFIDTag();
  if (!tag.data) {
    throw new Error("No RFID tag detected");
  }

  const tagId = generateTagId(tag);

  const book = await Books.findOne({ tagId });
  console.log(book);

  if (!book) {
    throw new Error("Book not found");
  }

  if (!book.available) {
    throw new Error("Book is not available for borrowing");
  }

  const user = await User.findOne({ userId });
  if (!user) {
    throw new Error("User not found");
  }

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 14);

  const borrowRecord = new BorrowRecord({
    userId: user._id,
    bookId: book._id,
    dueDate,
    status: "borrowed",
    borrowDate: new Date(),
  });

  await borrowRecord.save();

  // Update book copies and availability
  book.copies = (book.copies || 1) - 1;
  book.borrowedCount = (book.borrowedCount || 0) + 1;
  book.available = book.copies > 0;
  await book.save();

  const borrowedBooks = user.borrowedBooks || [];
  user.borrowedBooks = [...borrowedBooks, borrowRecord._id];
  await user.save();

  await sendDueDateReminder(user.email, book.title, dueDate);

  return {
    message: "Book borrowed successfully",
    borrowRecord,
    book: {
      title: book.title,
      author: book.author,
      isbn: book.isbn,
    },
    dueDate,
  };
};

export const returnBookService = async () => {
  const tag = await readRFIDTag();
  if (!tag.data) {
    throw new Error("No RFID tag detected");
  }

  const tagId = generateTagId(tag);

  const book = await Books.findOne({ tagId });
  if (!book) {
    throw new Error("Book not found");
  }

  const borrowRecord = await BorrowRecord.findOne({
    bookId: book._id,
    status: "borrowed",
  }).populate("userId");

  if (!borrowRecord) {
    throw new Error("No active borrow record found for this book");
  }

  // Calculate fine amount
  let fineAmount = 0;
  if (borrowRecord.dueDate && new Date() > borrowRecord.dueDate) {
    const daysOverdue = Math.ceil(
      (new Date().getTime() - borrowRecord.dueDate.getTime()) /
        (1000 * 3600 * 24)
    );
    fineAmount = daysOverdue * 1; // $1 per day
  }

  borrowRecord.status = "returned";
  borrowRecord.returnDate = new Date();
  borrowRecord.fineAmount = fineAmount;
  await borrowRecord.save();

  // Update book copies, availability, and borrowedCount
  book.copies = (book.copies || 0) + 1;
  book.available = true;
  await book.save();

  return {
    message: "Book returned successfully",
    book: {
      title: book.title,
      author: book.author,
      isbn: book.isbn,
    },
    fineAmount,
    borrowRecord,
  };
};

export const extendBorrowingService = async (
  borrowId: string,
  extensionDays: number
) => {
  const borrowRecord = await BorrowRecord.findById(borrowId)
    .populate("bookId")
    .populate("userId");

  if (!borrowRecord) {
    throw new Error("Borrow record not found");
  }

  if (borrowRecord.status !== "borrowed") {
    throw new Error(
      `Cannot extend due date. Book status is ${borrowRecord.status}`
    );
  }

  if ((borrowRecord.extensionCount || 0) >= 2) {
    throw new Error("Maximum extension limit reached");
  }

  const newDueDate = new Date(borrowRecord.dueDate);
  newDueDate.setDate(newDueDate.getDate() + extensionDays);

  borrowRecord.dueDate = newDueDate;
  borrowRecord.extensionCount = (borrowRecord.extensionCount || 0) + 1;
  await borrowRecord.save();

  const book = borrowRecord.bookId as any;
  const userId = borrowRecord.userId as any;
  console.log(userId);
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }

  await sendDueDateReminder(user.email, book.title, newDueDate);

  return {
    message: "Due date extended successfully",
    newDueDate,
    extensionsRemaining: 2 - borrowRecord.extensionCount,
    borrowRecord,
  };
};
