import { Router } from "express";
import { getCurrentUser } from "./getCurrentUser";

const router = Router();

router.get("/", getCurrentUser);

export default router;
