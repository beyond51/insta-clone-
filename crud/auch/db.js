const mongoose = require("mongoose");

mongoose.connect("mongodb://0.0.0.0/tillu");

const UserSchema = mongoose.Schema({
  name: String,
  email: String,
  password: String,
  mobile: String,
});

module.exports = mongoose.model("users", UserSchema);
