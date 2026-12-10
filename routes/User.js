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
  const { email, password } = req.body;
  try {
    const token = await User.matchPasswordAndGenerateToken(email, password);
    res.cookie("token", token).redirect("/");
  } catch (error) {
    return res.render("signin", {
      error: "Incorrect Email or Password",
    });
  }
});

router.get("/api/user/logout", (req, res) => {
  return res.clearCookie("token").redirect("/");
});

export { router as userRouter };
