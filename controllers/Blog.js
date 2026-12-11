import Comment from "../models/Comments.js";
import Blog from "../models/Blog.js";

export const addBlogPage = (req, res) => {
  res.render("addBlog", {
    user: req.user,
  });
};

export const getSingleBlog = async (req, res) => {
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
    return res.render("error");
  }
};

export const addBlog = async (req, res) => {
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
    return res.render("error");
  }
};
