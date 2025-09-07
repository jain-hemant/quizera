import { Router } from "express";
import progressController from "../controllers/progress.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

const router = Router();

router.post("/", authenticate, authorize(["student"]), progressController.createProgress);
router.get("/", authenticate, authorize(["admin", "teacher", "student"]), progressController.getProgresses);
router.get("/:id", authenticate, authorize(["admin", "teacher", "student"]), progressController.getProgressById);
router.put("/:id", authenticate, authorize(["admin"]), progressController.updateProgress);
router.delete("/:id", authenticate, authorize(["admin"]), progressController.deleteProgress);

export default router;