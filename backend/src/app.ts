import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express, { type Request, type Response } from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.routes";
import bookrouter from "./routes/book/index";
import genreRoutes from "./routes/genre.routes";
import swaggerDocs from "./swagger";
import morgan from "morgan";
import rfidRoutes from "./routes/rfid.routes";
dotenv.config();

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
app.use(cookieParser());

// Routes
app.use("/auth", authRoutes);
app.use("/genres", genreRoutes);
app.use("/books", bookrouter);
app.use("/rfid", rfidRoutes); // Add RFID routes

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     description: Use this endpoint to check if the server is running
 *     tags:
 *       - Health
 *     responses:
 *       200:
 *         description: Server is running
 *       500:
 *         description: Server is not running
 */
app.get("/health", (req: Request, res: Response) => {
  res.send("Server is running");
});

swaggerDocs(app, process.env.PORT as string);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI ?? "")
  .then(() => console.log("MongoDB connected"))
  .catch((err: Error) => console.error(err));
export default app;
