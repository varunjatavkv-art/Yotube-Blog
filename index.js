import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import { userRouter } from "./routes/User.js";
import { config } from "dotenv";
import { dbConnect } from "./db/dbConnection.js";
import checkForAuthenticationCookie from "./middlewares/authentication.js";
config();

const app = express();
const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));

dbConnect(MONGO_URI);
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", (req, res) => {
  res.render("homepage", {
    user: req.user,
  });
});

app.use("/", userRouter);

app.listen(PORT, () => {
  console.log(`server is up and running on port: ${PORT}`);
});
