const { default: mongoose } = require("mongoose");
const { applyTimestamps } = require("./Product.model");

let UserSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    isadmin: {
      type: Boolean,
      default: false,
    },
    password: {
      type: String,
    },
  },
  { Timestamps: true },
);
let UserModel = mongoose.model("users", UserSchema);
module.exports = UserModel;
