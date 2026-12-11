import Blog from "../models/Blog.js";

export const HomePage = async (req, res) => {
  const { search } = req.query;
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  const offset = (page - 1) * limit;

  const filter = search
    ? {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { body: { $regex: search, $options: "i" } },
        ],
      }
    : {};

  try {
    const blogs = await Blog.find(filter)
      .sort({ createdAt: -1 })
      .skip(offset)
      .limit(limit);

    const totalBlogs = await Blog.countDocuments(filter);
    res.render("homepage", {
      user: req.user,
      blogs: blogs,
      totalBlogs: totalBlogs,
      currentPage: page,
      totalPages: Math.ceil(totalBlogs / limit),
      title: search || "",
    });
  } catch (error) {
    console.log(error);
    return res.render("error");
  }
};
