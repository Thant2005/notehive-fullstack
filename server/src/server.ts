import "dotenv/config";
import cookieParser from "cookie-parser";

import express from "express";
import authRouter from "./routes/auth.routes.ts";
import noteRouter from "./routes/note.routes.ts";
import cors from "cors";
import commentRouter from "./routes/comment.routes.ts";

const app = express();

const PORT = process.env.PORT || 3005;
app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/notes", noteRouter);
app.use("/api/v1/notes/:noteId/comments", commentRouter);

app.get("/", (req, res) => {
  res.json({ message: "hello world" });
});
app.listen(PORT, () => {
  console.log(`Server is running on: http://localhost:${PORT}`);
});
