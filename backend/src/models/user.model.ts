import mongoose, { Schema, type Document, Types } from "mongoose";
import crypto from "node:crypto";

export interface IUser extends Document {
	userId: string;
	name: string;
	email: string;
	password: string;
	role: "student" | "faculty" | "staff" | "admin";
	borrowedBooks?: mongoose.Types.ObjectId[];
	wishlist?: mongoose.Types.ObjectId[];
	collegeId: string;
	department: string;
	phoneNumber: string;
	address?: string;
	createdAt: Date;
	updatedAt: Date;
	hashPassword(password: string): string;
	comparePassword(password: string): boolean;
}

const UserSchema = new Schema({
	userId: { type: String },
	name: { type: String, required: true },
	email: { type: String, required: true, unique: true },
	password: { type: String, required: true },
	role: {
		type: String,
		enum: ["student", "faculty", "staff", "admin"],
		default: "student",
	},
	borrowedBooks: [{ type: Schema.Types.ObjectId, ref: "BorrowRecord" }],
	wishlist: [{ type: Schema.Types.ObjectId, ref: "Book" }],
	collegeId: { type: String, required: true },
	department: { type: String, required: true },
	phoneNumber: { type: String, required: true },
	address: { type: String },
	createdAt: { type: Date, default: Date.now },
	updatedAt: { type: Date, default: Date.now },
}, {
	timestamps: true,
});

// Method to hash password
UserSchema.methods.hashPassword = (password: string): string => {
	const hash = crypto.createHash("sha256");
	hash.update(password);
	return hash.digest("hex");
};

// Method to compare password
UserSchema.methods.comparePassword = function (password: string): boolean {
	const hashedPassword = this.hashPassword(password);
	return this.password === hashedPassword;
};

const User = mongoose.model<IUser>("User", UserSchema);
export default User;
