const UserModel = require("../model/user.model");
let jwt = require("jsonwebtoken");
const usercontroller = async (req, res) => {
  try {
    let { name, email, isadmin, password } = req.body;

    console.log(name, email, isadmin, password);

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "all field are required",
      });
    }
    let user = await UserModel.create({
      name,
      email,
      isadmin,
      password,
    });

    let token = jwt.sign({ id: user._id }, "asdfghjklpoiuytrewqzxcvbnm", {
      expiresIn: "1h",
    });
    res.cookie("token", token);
    res.status(201).json({
      message: "user created",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "internal server error",
    });
  }
};
module.exports = usercontroller;
