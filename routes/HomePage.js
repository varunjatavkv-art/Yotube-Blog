import { Router } from "express";
import { HomePage } from "../controllers/HomePage.js";
const router = Router();

router.get("", HomePage);

export { router as HomePageRouter };
