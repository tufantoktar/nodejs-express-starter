import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { logger } from "./logger.js";

const port = process.env.PORT || 3000;

app.listen(port, () => {
  logger.info({ port }, "HTTP server listening");
  logger.info({ port }, "......");
});
