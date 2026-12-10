import express from "express";
import path from "path";
import { userRouter } from "./routes/User.js";

const app = express();
const PORT = 8000;

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.get("/", (req, res) => {
  res.render("homepage");
});

app.use("/api", userRouter);

app.listen(PORT, () => {
  console.log(`server is up and running on port: ${PORT}`);
});
