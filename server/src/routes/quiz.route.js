import { Router } from "express";
import quizController from "../controllers/quiz.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

const router = Router();

router.post("/", authenticate, authorize(["admin", "teacher"]), quizController.createQuiz);
router.get("/", authenticate, authorize(["admin", "teacher", "student"]), quizController.getQuizzes);
router.get("/:id", authenticate, authorize(["admin", "teacher", "student"]), quizController.getQuizById);
router.put("/:id", authenticate, authorize(["admin", "teacher"]), quizController.updateQuiz);
router.delete("/:id", authenticate, authorize(["admin", "teacher"]), quizController.deleteQuiz);

export default router;