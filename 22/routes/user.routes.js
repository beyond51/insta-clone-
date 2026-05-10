const express = require("express");
const usercontroller = require("../contollers/user.controller");

const router = express.Router();

router.post("/register", usercontroller);

module.exports = router;
