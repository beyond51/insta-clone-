const { default: mongoose } = require("mongoose");

let PostSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    imageurl: [
      {
        type: String,
        required: true,
      },
    ],
    caption: {
      type: String,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        default: [],
      },
    ],
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "comments",
        default: [],
      },
    ],
  },
  {
    timestamps: true,
  },
);
let PostModel = mongoose.model("posts", PostSchema);
module.exports = PostModel;
