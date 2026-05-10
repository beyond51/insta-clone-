const express = require("express");
const {
  RegisterController,
  LoginController,
  forgetPasswordController,
  resetPasswrodController,
  setPasswordController,
} = require("../contollers/Auth.controller");

let router = express.Router();
router.post("/register", RegisterController);
router.post("/login", LoginController);
router.post("/forget-password", forgetPasswordController);
router.get("/reset-password/:token", resetPasswrodController);
router.post("/set-password/", setPasswordController);

module.exports = router;
