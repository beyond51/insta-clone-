const express = require("express");
const productcontroller = require("../contollers/product.controller");
const usermiddleware = require("../middleware/user.middleware");
const adminmiddleware = require("../middleware/admin.middleware");

const router = express.Router();
router.post(
  "/create-product",
  usermiddleware,
  adminmiddleware,
  productcontroller,
);

module.exports = router;
