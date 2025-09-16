import { z } from "zod";
import mongoose from "mongoose";

// Helper function to validate ObjectId
const isValidObjectId = (value: string) => {
  return mongoose.Types.ObjectId.isValid(value);
};

export const addBookSchema = z.object({
  title: z.string().min(1, { message: "Title is required" }),
  author: z.string().min(1, { message: "Author is required" }),
  genre: z.string().refine(isValidObjectId, {
    message: "Invalid genre ID format",
  }),
  publishedDate: z.string().transform((str) => new Date(str)).optional(),
  description: z.string().optional(),
  available: z.boolean().optional(),
  copies: z.number().optional(),
  tags: z.array(z.string()).optional(),
  imageUrl: z.string().optional(),
  rating: z.number().optional(),
  location: z.string().optional(),
});

export const updateBookSchema = addBookSchema.partial();

export const extendSchema = z.object({
  reason: z.string().optional(),
  extensionDays: z.number().min(1).max(14).default(7)
});
