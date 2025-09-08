import { Router } from "express";
import { registerUser, loginUser, getMe, logout } from "../controllers/auth.controller.js";
import requireAuth from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login",    loginUser);
router.get("/me",        requireAuth, getMe);
router.post("/logout", logout);

export default router;
