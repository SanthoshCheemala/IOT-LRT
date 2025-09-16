import Books from "../../../models/book.model";
import BorrowRecord from "../../../models/borrowRecord.model";

export const getLibraryStats = async () => {
  const totalBooks = await Books.countDocuments();
  const availableBooks = await Books.countDocuments({ available: true });
  const borrowedBooks = await BorrowRecord.countDocuments({ status: "borrowed" });
  const overdueBooks = await BorrowRecord.countDocuments({
    status: "borrowed",
    dueDate: { $lt: new Date() }
  });

  return {
    totalBooks,
    availableBooks,
    borrowedBooks,
    overdueBooks,
    utilization: ((borrowedBooks / totalBooks) * 100).toFixed(2) + '%'
  };
};

export const getOverdueBooks = async () => {
  const overdueRecords = await BorrowRecord.find({
    status: "borrowed",
    dueDate: { $lt: new Date() }
  })
    .populate("bookId")
    .populate("userId")
    .sort({ dueDate: 1 });

  return overdueRecords;
};

export const getPopularBooks = async () => {
  const popularBooks = await Books.find()
    .sort({ 
      borrowedCount: -1, 
      rating: -1 
    })
    .limit(10);

  return popularBooks;
};

export const getUserHistory = async (userId: string) => {
  const borrowHistory = await BorrowRecord.find({ userId: userId.toString() })
    .populate("bookId")
    .sort({ borrowDate: -1 });

  return borrowHistory;
};

export const getRecommendations = async (userId: string) => {
  const userHistory = await BorrowRecord.find({ userId: userId.toString() })
    .populate("bookId");

  const userGenres = new Set(
    userHistory.map(record => (record.bookId as any).genre)
  );

  const recommendations = await Books.find({
    genre: { $in: Array.from(userGenres) },
    available: true,
    _id: { 
      $nin: userHistory.map(record => record.bookId) 
    }
  })
    .sort({ rating: -1, borrowedCount: -1 })
    .limit(5);

  return recommendations;
};

export const getGenreStats = async () => {
  const genreStats = await Books.aggregate([
    {
      $group: {
        _id: "$genre",
        count: { $sum: 1 },
        avgRating: { $avg: "$rating" },
        totalBorrows: { $sum: "$borrowedCount" }
      }
    },
    { $sort: { count: -1 } }
  ]);

  return genreStats;
};