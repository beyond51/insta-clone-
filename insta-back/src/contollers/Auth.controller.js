const UserModel = require("../model/User.model");
const sendmailto = require("../services/mail.service");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const RegisterController = async (req, res) => {
  try {
    let { username, name, password, mobile, email } = req.body;

    if (!username || !name || !email || !password) {
      return (
        res.status(400),
        json({
          message: "all field are required",
        })
      );
    }
    let isExist = await UserModel.findOne({ username });
    if (isExist) {
      return res.status(409).json({
        message: "user already exist",
      });
    }
    let newUser = await UserModel.create({
      name,
      username,
      password,
      mobile,
      email,
    });

    let token = newUser.generatesJwt();
    res.cookie("token", token);

    return res.status(201).json({
      message: "user registered",
      user: newUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
const LoginController = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    if ((!username && !email) || !password) {
      return res.status(400).json({
        message: "all field are required",
      });
    }
    let loginUser = await UserModel.findOne({
      $or: [{ email }, { username }],
    });
    if (!loginUser) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    let checkpass = await loginUser.comparePass(password);
    if (!checkpass) {
      return res.status(401).json({
        message: "invalid credential retry",
      });
    }
    let token = await loginUser.generatesJwt();
    res.cookie("token", token);

    return res.status(200).json({
      message: "user loggedIn",
      user: loginUser,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
const forgetPasswordController = async (req, res) => {
  try {
    let { email } = req.body;

    if (!email) {
      return res.status(401).json({
        message: "email is required",
      });
    }
    let isexisted = await UserModel.findOne({ email });

    if (!isexisted) {
      return res.status(400).json({
        message: "user not find",
      });
    }
    let token = jwt.sign({ id: isexisted._id }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });

    let rawapi = `http://localhost:3000/api/auth/reset-password/${token}`;

    await sendmailto(
      isexisted.email,
      "reset password",
      `<a href=${rawapi}>click me</a>`,
    );

    return res.status(200).json({
      message: "mail sent",
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message,
      message: "internal server error",
    });
  }
};
const resetPasswrodController = async (req, res) => {
  let token = req.params.token;
  if (!token) {
    return res.status(400).json({
      message: "unautherise token",
    });
  }
  let decode = jwt.verify(token, process.env.SECRET_KEY);
  console.log(decode);

  if (!decode) {
    return res.status(400).json({
      message: "invalid tokon",
    });
  }

  let user = await UserModel.findOne({ _id: decode.id });

  res.render("index.ejs", { id: user._id });
};
const setPasswordController = async (req, res) => {
  let { password, id } = req.body;

  if (!password || !id) {
    return res.status(404).json({
      message: "not found",
    });
  }

  let hashpass = await bcrypt.hash(password, 10);

  let user = await UserModel.findByIdAndUpdate(
    id,
    {
      password: hashpass,
    },
    {
      new: true,
    },
  );

  res.status(201).json({
    message: "updated",
    user,
  });
};
module.exports = {
  RegisterController,
  LoginController,
  forgetPasswordController,
  resetPasswrodController,
  setPasswordController,
};
