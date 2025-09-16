import mongoose, { Schema, Document } from "mongoose";

export interface IBookReview {
  userId: string;
  rating: number;
  review: string;
  createdAt: Date;
}

export interface IBook extends Document {
  isbn: string;
  title: string;
  author: string;
  genre: mongoose.Types.ObjectId;
  publishedDate: Date;
  description?: string;
  available: boolean;
  borrowedCount: number;
  status: "available" | "checked out" | "reserved" | "maintenance";
  publisher: string;
  pages: number;
  location?: string;
  dueDate?: Date;
  timesBorrowed: number;
  tags?: string[];
  copies?: number;
  rating?: number;
  imageUrl?: string;
  reviews?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const BookSchema = new Schema<IBook>(
  {
    isbn: { type: String, unique: true, required: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    genre: { type: Schema.Types.ObjectId, ref: "Genres" },
    description: { type: String },
    available: { type: Boolean, default: true },
    borrowedCount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["available", "checked out", "reserved", "maintenance"],
      default: "available",
    },
    publisher: { type: String },
    publishedDate: { type: Date },
    pages: { type: Number },
    location: { type: String },
    dueDate: { type: Date },
    rating: { type: Number },
    timesBorrowed: { type: Number, default: 0 },
    copies: { type: Number, default: 1 }, // Number of copies available
    tags: { type: [String] }, // Tags like "bestseller," "new," etc.
    reviews: { type: [String] }, // Reviews
    imageUrl: { type: String },
  },
  {
    timestamps: true, // Automatically creates `createdAt` and `updatedAt` fields
  }
);

const Book = mongoose.model<IBook>("Books", BookSchema);
export default Book;
