const jwt = require("jsonwebtoken");
const UserModel = require("../model/User.model");
let postMiddleware = async (req, res, next) => {
  try {
    let token = req.cookies.token;

    if (!token) {
      return res.status(404).json({
        message: "token not found",
      });
    }

    let decode = jwt.verify(token, process.env.SECRET_KEY);
    if (!decode) {
      return res.status(401).json({
        message: "invalid token ",
      });
    }

    let loginUser = await UserModel.findById(decode.id);
    req.user = loginUser;
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
module.exports = postMiddleware;
