import { Router } from "express";
import { authController } from "../controllers/AuthController";
import axios from "axios";

const router: Router = Router();

router.post("/login", authController.login);
router.post("/google", authController.googleLogin);
router.post("/github", authController.githubLogin);

export default router; 