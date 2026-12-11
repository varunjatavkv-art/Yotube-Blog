import { Router } from "express";
import Blog from "../models/Blog.js";
import { upload } from "../middlewares/upload_blogs.js";
import Comment from "../models/Comments.js";

const router = Router();

router.get("/add-blog", async (req, res) => {
  res.render("addBlog", {
    user: req.user,
  });
});

router.get("/blog/:id", async (req, res) => {
  try {
    const singleBlog = await Blog.findOne({ _id: req.params.id }).populate(
      "createdBy",
    );

    const comments = await Comment.find({
      blogId: req.params.id,
      createdBy: req.user._id,
    }).populate("createdBy");
    res.render("singleBlog", {
      user: req.user,
      singleBlog: singleBlog,
      comments: comments,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: "Internal server error" });
  }
});
router.post(
  "/api/blog/post",
  upload.single("coverImageUrl"),
  async (req, res) => {
    const { title, body } = req.body;

    const user_id = req.user._id;
    const { filename } = req.file;
    try {
      const blog = await Blog({
        title,
        body,
        coverImageUrl: `/uploads/${filename}`,
        createdBy: user_id,
      });
      blog.save();
      return res.redirect("/");
    } catch (error) {
      return res.status(500).json({ message: "Internal server error" });
    }
  },
);

export { router as BlogRouter };
