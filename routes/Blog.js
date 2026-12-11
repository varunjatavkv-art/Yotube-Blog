import { Router } from "express";
import { upload } from "../middlewares/upload_blogs.js";
import { addBlog, addBlogPage, getSingleBlog } from "../controllers/Blog.js";

const router = Router();

router.get("/add-blog", addBlogPage);

router.get("/blog/:id", getSingleBlog);
router.post("/api/blog/post", upload.single("coverImageUrl"), addBlog);

export { router as BlogRouter };
