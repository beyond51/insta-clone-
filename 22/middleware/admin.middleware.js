const adminmiddleware = async (req, res, next) => {
  try {
    let user = req.user;

    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    if ((user.isadmin == true)) {
      next();
    } else {
      res.status(401).json({
        message: "sryy u are unauthorised",
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "internal server error",
    });
  }
};
module.exports = adminmiddleware;
