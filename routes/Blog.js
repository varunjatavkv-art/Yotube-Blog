import { Router } from "express";
import Blog from "../models/Blog.js";

const router = Router();

router.get("/blog", async (req, res) => {
  res.render("blog", {
    user: req.user,
  });
});
router.post("/api/blog/post", async (req, res) => {
  const { title, body, coverImageUrl } = req.body;

  const user_id = req.user._id;
  try {
    const blog = await Blog({
      title,
      body,
      coverImageUrl,
      user_id,
    });
    blog.save();
    return res.redirect("/");
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

export { router as BlogRouter };
