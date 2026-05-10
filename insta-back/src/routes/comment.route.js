let express = require("express");
const postMiddleware = require("../middleware/post.middleware");
const { addCommentcontoller } = require("../contollers/comment.controller");

let router = express.Router();

router.post("/add-comment/:postId", postMiddleware, addCommentcontoller);
module.exports = router;
