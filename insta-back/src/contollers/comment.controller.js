const CommentModel = require("../model/comment.model");

const addCommentcontoller = async (req, res) => {
  try {
    let { comment } = req.body;
    let { postId } = req.params;

    if (!comment) {
      return res.status(400).json({
        message: "all fields are required",
      });
    }

    let addcomment = await CommentModel.create({
      comment,
      userId: req.user._id,
      postId,
    });

    return res.status(201).json({
      message: "comment add successfully",
      addcomment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
module.exports = { addCommentcontoller };
