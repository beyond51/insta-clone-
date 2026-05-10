const express = require("express");
const postMiddleware = require("../middleware/post.middleware");
const {
  CreatePostContoller,
  getPostController,
} = require("../contollers/Post.controller");
const upload = require("../config/multer");

let router = express.Router();

router.post(
  "/create",
  postMiddleware,
  upload.array("images", 5),
  CreatePostContoller,
);
router.get("/get/:userId", getPostController);
module.exports = router;
