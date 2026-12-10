import { Router } from "express";
import { User } from "../models/User.js";

const router = Router();

router.get("/signin", (req, res) => {
  return res.render("signin");
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});
router.post("/user/signin", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const newUser = await User({ fullName, email, password });
    newUser.save();
    res.status(201).json({ message: "New User is created successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error!" });
  }
});

export { router as userRouter };
