import express from "express";
import { login, dashboard, logout } from "../controllers/authController.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/login", login);
router.get("/dashboard", isAuthenticated, dashboard);
router.get("/logout", logout);

export default router;