import mongoose, { Schema, Document, Types } from "mongoose";

export interface IBorrowRecord extends Document {
  _id: Types.ObjectId;
  userId: string; // Changed from Types.ObjectId to string
  bookId: Types.ObjectId;
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  status: "borrowed" | "returned" | "overdue" | "reserved";
  fineAmount?: number;
  extensionCount?: number;
}

const BorrowRecordSchema = new Schema({
  userId: { type: String, required: true }, // Changed from Schema.Types.ObjectId to String
  bookId: { type: Schema.Types.ObjectId, ref: "Books", required: true },
  borrowDate: { type: Date, required: true, default: Date.now },
  dueDate: { type: Date, required: true },
  returnDate: { type: Date },
  status: {
    type: String,
    enum: ["borrowed", "returned", "overdue", "reserved"],
    default: "borrowed",
  },
  fineAmount: { type: Number, default: 0 },
  extensionCount: { type: Number, default: 0 },
}, {
  timestamps: true,
});

export default mongoose.model<IBorrowRecord>("BorrowRecord", BorrowRecordSchema);