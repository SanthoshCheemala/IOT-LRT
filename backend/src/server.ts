import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import swaggerDocs from "./swagger";
import { cleanup } from "./utils/rfidUtils";

console.log(`Using PORT_PATH: ${process.env.PORT_PATH}`);

const PORT = process.env.PORT ?? "8000";
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  swaggerDocs(app, PORT);
});

// Cleanup on server shutdown
process.on("SIGTERM", () => {
  cleanup();
  server.close();
});

process.on("SIGINT", () => {
  cleanup();
  server.close();
});
