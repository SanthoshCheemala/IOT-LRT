import mongoose, { Document, Schema } from "mongoose";

export interface IGenre extends Document {
    name: string;
    books: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const GenreSchema = new Schema({
    name: { type: String, required: true, unique: true },
    books: [{ type: Schema.Types.ObjectId, ref: "Books" }],
}, {
    timestamps: true,
});

const Genres = mongoose.model<IGenre>("Genres", GenreSchema);
export default Genres;
