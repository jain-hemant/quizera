import { Router } from "express";
import attemptController from "../controllers/attempt.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

const router = Router();

router.post("/", authenticate, authorize(["student"]), attemptController.createAttempt);
router.get("/", authenticate, authorize(["admin", "teacher", "student"]), attemptController.getAttempts);
router.get("/:id", authenticate, authorize(["admin", "teacher", "student"]), attemptController.getAttemptById);
router.put("/:id", authenticate, authorize(["admin"]), attemptController.updateAttempt);
router.delete("/:id", authenticate, authorize(["admin"]), attemptController.deleteAttempt);

export default router;