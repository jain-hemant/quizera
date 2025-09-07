import { Router } from "express";
import topicController from "../controllers/topic.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

const router = Router();

router.post("/", authenticate, authorize(["admin", "teacher"]), topicController.createTopic);
router.get("/", authenticate, authorize(["admin", "teacher", "student"]), topicController.getTopics);
router.get("/:id", authenticate, authorize(["admin", "teacher", "student"]), topicController.getTopicById);
router.put("/:id", authenticate, authorize(["admin", "teacher"]), topicController.updateTopic);
router.delete("/:id", authenticate, authorize(["admin", "teacher"]), topicController.deleteTopic);

export default router;