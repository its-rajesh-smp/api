import { validate } from "@/middlewares";
import { loginSchema, registerSchema } from "@/validators";
import { Router } from "express";
import { login } from "./login";
import { register } from "./register";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

export default router;
