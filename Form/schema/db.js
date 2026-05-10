const mongoose = require("mongoose");
mongoose.connect("mongodb://0.0.0.0/auchh");

let UserSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: String,
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("user", UserSchema);
