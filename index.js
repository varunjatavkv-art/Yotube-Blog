import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import { userRouter } from "./routes/User.js";
import { config } from "dotenv";
import { dbConnect } from "./db/dbConnection.js";
import checkForAuthenticationCookie from "./middlewares/authentication.js";
import { BlogRouter } from "./routes/Blog.js";
import Blog from "./models/Blog.js";
import { CommentRouter } from "./routes/Comment.js";
config();

const app = express();
const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")));

dbConnect(MONGO_URI);
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", async (req, res) => {
  const blogs = await Blog.find({});
  res.render("homepage", {
    user: req.user,
    blogs: blogs,
  });
});

app.use("/", userRouter);
app.use("/", BlogRouter);
app.use("/", CommentRouter);

app.listen(PORT, () => {
  console.log(`server is up and running on port: ${PORT}`);
});
