import { Router } from "express";
import { addComment } from "../controllers/Comments.js";
const router = Router();

router.post("/api/blog/comment/post/:blogId", addComment);

export { router as CommentRouter };
