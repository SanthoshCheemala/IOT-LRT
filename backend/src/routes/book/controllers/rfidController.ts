import { Request, Response, NextFunction } from "express";
import { RFIDTag } from "../../../types/rfid";
import { readRFIDTag, generateTagId } from "../../../utils/rfidUtils";
import Books from "../../../models/book.model";

/**
 * @swagger
 * components:
 *   schemas:
 *     RFIDTag:
 *       type: object
 *       properties:
 *         hexUid:
 *           type: string
 *         data:
 *           type: string
 */


export const linkRFIDToBook = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { isbn } = req.params;

  try {
    const tag: RFIDTag = await readRFIDTag();
    if (!tag.data) {
      return res.status(400).json({ message: "No data read from RFID tag" });
    }

    const tagId = generateTagId(tag);

    const book = await Books.findOneAndUpdate(
      { isbn },
      { tagId: tagId },
      { new: true }
    );

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({
      message: "RFID tag linked successfully",
      book,
    });
  } catch (error) {
    if (error instanceof Error && error.message === "RFID read timeout") {
      return res.status(408).json({ message: "RFID read timeout" });
    }
    return next(error);
  }
};

export const getBookByRFID = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const tag: RFIDTag = await readRFIDTag();
    console.log("RFID tag data:", tag.data);

    if (!tag.data) {
      return res.status(404).json({ message: "No RFID tag detected" });
    }

    const tagId = generateTagId(tag);

    const book = await Books.findOne({ tagId });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json(book);
  } catch (error) {
    return next(error);
  }
};
