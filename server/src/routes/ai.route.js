import { Router } from "express";
import aiController from "../controllers/ai.controller.js";
import authenticate from "../middlewares/auth.middleware.js";
import authorize from "../middlewares/authorize.middleware.js";

const router = Router();

router.post("/recommendations", authenticate, authorize(["student"]), aiController.getRecommendations);

export default router;