const productModel = require("../model/Product.model");

let productcontroller = async (req, res) => {
  let { productname, productTitle, description, currency, amount, category } =
    req.body;
  if (
    !productname ||
    !productTitle ||
    !description ||
    !currency ||
    !amount ||
    !category
  ) {
    return res.json({
      message: "all filed are required",
    });
  }
  let product = await productModel.create({
    productname,
    productTitle,
    description,
    price: {
      currency,
      amount,
    },
    category,
  });
  res.json({
    message: "done",
    product,
  });
};
module.exports = productcontroller;
