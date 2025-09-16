import { Router, Request, Response } from "express";
import { readRFIDTag } from "../utils/rfidUtils";
import RFIDManager from "../utils/rfidManager";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: RFID
 *   description: RFID reader operations
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     RFIDTag:
 *       type: object
 *       properties:
 *         hexFormat:
 *           type: string
 *           description: RFID tag ID in hexadecimal format
 *         storedData:
 *           type: string
 *           description: Data stored in the RFID tag
 *     RFIDStatus:
 *       type: object
 *       properties:
 *         status:
 *           type: string
 *           enum: [connected, disconnected, error]
 *           description: Current status of RFID reader
 *         port:
 *           type: string
 *           description: Port path where RFID reader is connected
 */

/**
 * @swagger
 * /rfid/read:
 *   get:
 *     summary: Read RFID tag
 *     tags: [RFID]
 *     responses:
 *       200:
 *         description: RFID tag read successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RFIDTag'
 *       408:
 *         description: RFID read timeout
 *       429:
 *         description: RFID reader is busy
 *       503:
 *         description: RFID reader not available
 */

/**
 * @swagger
 * /rfid/status:
 *   get:
 *     summary: Get RFID reader status
 *     tags: [RFID]
 *     responses:
 *       200:
 *         description: RFID reader status retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RFIDStatus'
 *       500:
 *         description: Error checking RFID reader status
 */

router.get("/read", async (req: Request, res: Response) => {
  try {
    const tag = await readRFIDTag();
    res.json({
      hexFormat: tag.hexUid,
      storedData: tag.data,
    });
  } catch (error: any) {
    console.error("RFID read error:", error);
    if (error.message === "RFID read timeout") {
      res.status(408).json({ message: "RFID read timeout" });
    } else if (error.message.includes("Port not available")) {
      res.status(503).json({ message: "RFID reader not available" });
    } else if (error.message === "Another read operation is in progress") {
      res
        .status(429)
        .json({ message: "RFID reader is busy. Please try again later." });
    } else {
      res.status(500).json({ message: "Error reading RFID tag" });
    }
  }
});

router.get("/status", (req: Request, res: Response) => {
  try {
    const manager = RFIDManager.getInstance();
    const isReaderInitialized = manager.isInitialized();
    res.json({
      status: isReaderInitialized ? "connected" : "disconnected",
      port: process.env.PORT_PATH
    });
  } catch (error: any) {
    console.error("RFID status check error:", error);
    res.status(500).json({ 
      status: "error", 
      message: error.message 
    });
  }
});

export default router;
