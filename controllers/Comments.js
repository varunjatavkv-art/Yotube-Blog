import Comment from "../models/Comments.js";

export const addComment = async (req, res) => {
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
    return res.render("error");
  }
};
