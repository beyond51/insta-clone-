const PostModel = require("../model/post.model");
const sendtoImageKit = require("../services/storage.service");

const CreatePostContoller = async (req, res) => {
  try {
    let { caption } = req.body;
    let images = req.files;
    if (images.length == 0) {
      return res.status(400).json({
        message: "all fields are required",
      });
    }

    let response = await Promise.all(
      images.map(async (elem) => {
        return await sendtoImageKit(elem.buffer, elem.originalname);
      }),
    );

    let post = await PostModel.create({
      userId: req.user._id,
      imageurl: response.map((elem) => elem.url),
      caption,
    });

    return res.status(201).json({
      message: "post created",
      post,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

const getPostController = async (req, res) => {
  let { userId } = req.params;

  let posts = await PostModel.find({ userId });
  return res.status(200).json({
    message: "posts fetched",
    posts,
  });
};
module.exports = { CreatePostContoller, getPostController };
