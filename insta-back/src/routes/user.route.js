const express = require("express");
const { fetchLoginUserController } = require("../contollers/User.controller");
const postMiddleware = require("../middleware/post.middleware");

let router = express.Router();
router.get("/me", postMiddleware, fetchLoginUserController);

module.exports = router;
