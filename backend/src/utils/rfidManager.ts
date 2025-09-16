import { RFIDTag } from "../types/rfid";
import RFIDReader from "./rfidReader";

class RFIDManager {
  private static instance: RFIDManager;
  private reader: RFIDReader | null = null;
  private isReading: boolean = false;

  private constructor() {}

  public static getInstance(): RFIDManager {
    if (!RFIDManager.instance) {
      RFIDManager.instance = new RFIDManager();
    }
    return RFIDManager.instance;
  }

  public async initialize(
    portPath: string = process.env.PORT_PATH!
  ): Promise<void> {
    if (this.reader && this.reader.isPortOpen()) {
      console.log("RFID reader already initialized");
      return;
    }

    try {
      await this.cleanup(); // Always cleanup before new initialization
      this.reader = new RFIDReader(portPath);
      await this.reader.open();
      console.log("RFID reader initialized successfully");

      // Updated to use public method
      this.reader.onPortClose(async () => {
        console.log('Port closed unexpectedly, attempting to reconnect...');
        this.reader = null;
        await this.initialize(portPath);
      });
    } catch (error: any) {
      console.error("RFID initialization error:", error);
      this.reader = null;
      throw error;
    }
  }

  public async readTag(
    portPath?: string,
    timeout: number = 30000
  ): Promise<RFIDTag> {
    if (this.isReading) {
      throw new Error("Another read operation is in progress");
    }

    try {
      if (!this.reader) {
        await this.initialize(portPath);
      }

      this.isReading = true;
      return await this.waitForTag(timeout);
    } finally {
      this.isReading = false;
    }
  }

  private waitForTag(timeout: number): Promise<RFIDTag> {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error("RFID read timeout"));
      }, timeout);

      if (!this.reader) {
        clearTimeout(timer);
        reject(new Error("RFID reader not initialized"));
        return;
      }

      this.reader.onTagRead((tag) => {
        clearTimeout(timer);
        resolve(tag);
      });
    });
  }

  public async cleanup(): Promise<void> {
    if (this.reader) {
      await this.reader.close();
      this.reader = null;
    }
  }

  public isInitialized(): boolean {
    return !!(this.reader && this.reader.isPortOpen());
  }
}

export default RFIDManager;
