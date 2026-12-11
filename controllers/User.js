import { User } from "../models/User.js";

export const singinPage = (req, res) => {
  return res.render("signin");
};

export const signupPage = (req, res) => {
  return res.render("signup");
};

export const singup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    const newUser = await User({ fullName, email, password });
    newUser.save();
    return res.redirect("/");
  } catch (error) {
    return res.render("error");
  }
};

export const singin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const token = await User.matchPasswordAndGenerateToken(email, password);
    res.cookie("token", token).redirect("/");
  } catch (error) {
    return res.render("signin", {
      error: "Incorrect Email or Password",
    });
  }
};

export const logout = (req, res) => {
  return res.clearCookie("token").redirect("/");
};
