import { Router } from "express";
import { User } from "../models/User.js";

const router = Router();

router.get("/signin", (req, res) => {
  return res.render("signin");
});

router.get("/signup", (req, res) => {
  return res.render("signup");
});
router.post("/api/user/signup", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const newUser = await User({ fullName, email, password });
    newUser.save();
    return res.redirect("/");
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error!" });
  }
});

router.post("/api/user/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = User.findOne({ email });
    if (!user) {
      res.status(404).json({ message: "User not found" });
    }
    // const validPassword =
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error!" });
  }
});

export { router as userRouter };
