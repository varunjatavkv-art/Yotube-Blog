import { Router } from "express";
import { upload } from "../middlewares/upload_blogs.js";
import { addBlog, addBlogPage, getSingleBlog } from "../controllers/Blog.js";
import { authorizeUserRole } from "../services/authentication.js";

const router = Router();

router.get("/add-blog", authorizeUserRole("ADMIN"), addBlogPage);

router.get("/blog/:id", authorizeUserRole("ADMIN", "USER"), getSingleBlog);
router.post(
  "/api/blog/post",
  authorizeUserRole("ADMIN"),
  upload.single("coverImageUrl"),
  addBlog,
);

export { router as BlogRouter };
