let jwt = require("jsonwebtoken");
const UserModel = require("../model/user.model");
const usermiddleware = async (req, res, next) => {
  try {
    let token = req.cookies.token;
    if (!token) {
      return res.status(404).json({
        message: "token not found",
      });
    }
    let decode = jwt.verify(token, "asdfghjklpoiuytrewqzxcvbnm");

    if (!decode) {
      return res.status(400).json({
        message: "token is not valid",
      });
    }
    let loggedinuser = await UserModel.findById({ _id: decode.id });
    req.user = loggedinuser;
    next();
  } catch (error) {
    res.status(500).json({
      message: "internal server error",
    });
  }
};
module.exports = usermiddleware;
