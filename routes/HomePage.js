import { Router } from "express";
import { HomePage } from "../controllers/HomePage.js";
import { authorizeUserRole } from "../services/authentication.js";
const router = Router();

router.get("", authorizeUserRole("ADMIN", "USER"), HomePage);

export { router as HomePageRouter };
