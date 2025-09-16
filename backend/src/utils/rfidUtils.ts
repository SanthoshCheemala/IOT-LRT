import { RFIDTag } from "../types/rfid";
import RFIDManager from "./rfidManager";
import crypto from "crypto";

export async function readRFIDTag(
  portPath?: string,
  timeout: number = 30000
): Promise<RFIDTag> {
  const manager = RFIDManager.getInstance();
  return await manager.readTag(portPath, timeout);
}

export const generateTagId = (tag: RFIDTag): string => {
  if (!tag.hexUid) {
    throw new Error("Invalid RFID tag: Missing hexUid");
  }

  const uid = tag.hexUid.replace("UID:", "").replace(/:/g, "");
  const data = tag.data || "";

  const combined = `${data}${uid}`;
  if (!combined.trim()) {
    throw new Error("Invalid RFID tag: Empty data");
  }

  const hash = crypto.createHash("sha256").update(combined).digest("hex");
  return hash.substring(0, 6);
};

export async function cleanup(): Promise<void> {
  const manager = RFIDManager.getInstance();
  await manager.cleanup();
}
