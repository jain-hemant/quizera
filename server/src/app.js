import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./routes/auth.route.js";
import topicRouter from "./routes/topic.route.js";
import quizRouter from "./routes/quiz.route.js";
import attemptRouter from "./routes/attempt.route.js";
import progressRouter from "./routes/progress.route.js";
import aiRouter from "./routes/ai.route.js";

import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));

app.use("/api/auth", authRouter);
app.use("/api/topics", topicRouter);
app.use("/api/quizzes", quizRouter);
app.use("/api/attempts", attemptRouter);
app.use("/api/progresses", progressRouter);
app.use("/api/ai", aiRouter);

app.get("/health", (req, res) => res.status(200).json({ "message": "Server health is good." }));

app.use(errorHandler);

export default app;