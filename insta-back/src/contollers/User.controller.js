let fetchLoginUserController = async (req, res) => {
  try {
    return res.status(200).json({
      message: "user fetched successfully",
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};
module.exports = { fetchLoginUserController };
