import { Router } from "express";

import {
  logout,
  signupPage,
  singin,
  singinPage,
  singup,
} from "../controllers/User.js";

const router = Router();

router.get("/signin", singinPage);

router.get("/signup", signupPage);
router.post("/api/user/signup", singup);

router.post("/api/user/signin", singin);

router.get("/api/user/logout", logout);

export { router as userRouter };
