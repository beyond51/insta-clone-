const sendtoImagekit = require("../services/storage.service");

const uploadimageconstroller = async (req, res) => {
  try {
    let data = req.file;
    if (!data) {
      return res.status(404).json({
        message: "not found",
      });
    }
    console.log(data);
    let uploadFile = await sendtoImagekit(data.buffer, data.originalname);
    console.log(uploadFile);

    return res.status(201).json({
      message: "uploaded",
    });
  } catch (error) {
    return res.status(500).json({
      message: "internal server error",
      error: error.message,
    });
  }
};

module.exports = uploadimageconstroller;
