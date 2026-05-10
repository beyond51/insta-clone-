const express = require("express");
const cookiepraser = require("cookie-parser");
const cors = require("cors");
let app = express();
const connectDb = require("./config/db");
connectDb();
const authRoutes = require("./routes/auth.route");
const postRoutes = require("./routes/post.route");
const commentRoutes = require("./routes/comment.route");
const userRoutes = require("./routes/user.route");
const sendmailto = require("./services/mail.service");
app.set("view engine", "ejs");
app.use(express.json());
app.use(cookiepraser());

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);
app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);
app.use("/api/comment", commentRoutes);
app.use("/api/user", userRoutes);

module.exports = app;
