import { Router } from "express";
import Comment from "../models/Comments.js";
const router = Router();

router.post("/api/blog/comment/post/:blogId", async (req, res) => {
  const { content } = req.body;
  try {
    const comment = await Comment({
      content,
      blogId: req.params.blogId,
      createdBy: req.user._id,
    });

    comment.save();
    res.redirect("/blog/" + req.params.blogId);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Internal Server Error" });
  }
});

// router.get("api/comment/post:blogId", async (req, res) => {
//   try {
//     const comments = await Comment.find({ blogId, createdBy: req.user._id });
//     res.render("singleBlog", { comments });
//   } catch (error) {
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// });
export { router as CommentRouter };
