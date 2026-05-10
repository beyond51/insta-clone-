const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

let userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    mobile: {
      type: String,
      minlength: 10,
      maxlength: 10,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      trim: true,
    },
    followers: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    followings: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "posts",
    },
    isactive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  try {
    this.password = await bcrypt.hash(this.password, 10);
  } catch (error) {
    console.log("error in pre", error);
  }
});

userSchema.methods.generatesJwt = function () {
  let token = jwt.sign({ id: this._id }, process.env.SECRET_KEY, {
    expiresIn: "1d",
  });
  return token;
};
userSchema.methods.comparePass = async function (password) {
  let checkpass = await bcrypt.compare(password, this.password);
  return checkpass;
};

let UserModel = mongoose.model("users", userSchema);

module.exports = UserModel;
