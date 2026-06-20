import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

import { requestLogger } from "./middleware/requestLogger";
import { errorHandler } from "./middleware/errorHandler";

import chatRouter from "../src/routes/chat.routs"; // ✅ ADD THIS

dotenv.config();

const app = express();

// security middleware
app.use(helmet());
app.use(cors());

// body parser
app.use(express.json());

// custom middleware
app.use(requestLogger);

// ✅ MCP CHAT ROUTE
app.use("/chat", chatRouter);
app.use("/chat-with-context", chatRouter); // ✅ ADD THIS

app.get("/", (req, res) => {
  res.json({
    message: "Agentic AI Platform Running"
  });
});

// error handler (must be last)
app.use(errorHandler);

export default app;