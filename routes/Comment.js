import { Router } from "express";
import { addComment } from "../controllers/Comments.js";
import { authorizeUserRole } from "../services/authentication.js";
const router = Router();

router.post(
  "/api/blog/comment/post/:blogId",
  authorizeUserRole("ADMIN", "USER"),
  addComment,
);

export { router as CommentRouter };
